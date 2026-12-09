"use client";
import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import { gsap } from "gsap";

export type Room = { name: string; note: string; img: string };

export default function Ring({ rooms, children, cta }: { rooms: Room[]; children: React.ReactNode; cta: React.ReactNode }) {
  const ring = useRef<HTMLDivElement>(null);
  const stage = useRef<HTMLDivElement>(null);
  const rot = useRef({ y: 0 });
  const [active, setActive] = useState(0);
  const step = 360 / rooms.length;

  useEffect(() => {
    const el = ring.current!;
    const st = stage.current!;
    const radius = () => Math.round((el.offsetWidth / 2) / Math.tan(Math.PI / rooms.length)) + 40;
    const place = () => {
      const r = radius();
      Array.from(el.children).forEach((c, i) => {
        (c as HTMLElement).style.transform = `rotateY(${i * step}deg) translateZ(${r}px)`;
      });
      el.style.transform = `translateZ(${-r}px) rotateX(-6deg) rotateY(${rot.current.y}deg)`;
    };
    place();
    window.addEventListener("resize", place);

    const render = () => {
      const r = radius();
      el.style.transform = `translateZ(${-r}px) rotateX(-6deg) rotateY(${rot.current.y}deg)`;
      const idx = ((Math.round(-rot.current.y / step) % rooms.length) + rooms.length) % rooms.length;
      setActive(idx);
    };

    // idle auto-rotation
    const idle = gsap.to(rot.current, { y: "-=360", duration: 60, ease: "none", repeat: -1, onUpdate: render });

    let dragging = false, sx = 0, sy = 0;
    const down = (e: PointerEvent) => { dragging = true; sx = e.clientX; sy = rot.current.y; idle.pause(); st.setPointerCapture(e.pointerId); };
    const move = (e: PointerEvent) => { if (!dragging) return; rot.current.y = sy + (e.clientX - sx) * 0.35; render(); };
    const up = () => {
      if (!dragging) return; dragging = false;
      const snap = Math.round(rot.current.y / step) * step;
      gsap.to(rot.current, { y: snap, duration: .8, ease: "power3.out", onUpdate: render, onComplete: () => { idle.invalidate().restart(); } });
    };
    st.addEventListener("pointerdown", down);
    st.addEventListener("pointermove", move);
    window.addEventListener("pointerup", up);

    const go = (e: Event) => {
      const i = (e as CustomEvent<number>).detail;
      idle.pause();
      const cur = rot.current.y;
      const target = -i * step;
      const diff = ((target - cur) % 360 + 540) % 360 - 180;
      gsap.to(rot.current, { y: cur + diff, duration: 1.1, ease: "power3.inOut", onUpdate: render });
    };
    st.addEventListener("ring:go", go);

    return () => {
      idle.kill();
      window.removeEventListener("resize", place);
      window.removeEventListener("pointerup", up);
      st.removeEventListener("pointerdown", down);
      st.removeEventListener("pointermove", move);
      st.removeEventListener("ring:go", go);
    };
  }, [rooms.length, step]);

  return (
    <>
      <div className="stay-copy">
      {children}
      <ul className="rooms-list" data-reveal>
        {rooms.map((r, i) => (
          <li key={r.name}>
            <button
              className={i === active ? "on" : ""}
              onClick={() => stage.current?.dispatchEvent(new CustomEvent("ring:go", { detail: i }))}
            >
              {r.name} <small>{r.note}</small>
            </button>
          </li>
        ))}
      </ul>
      {cta}
      </div>
      <div ref={stage} className="stage" id="ring-stage" aria-label="Drag to explore the rooms">
        <div ref={ring} className="ring3d">
          {rooms.map((r) => (
            <figure key={r.name}>
              <Image src={r.img} alt={`${r.name} at Ubuntu Bali`} fill sizes="320px" quality={90} draggable={false} />
              <figcaption>{r.name}</figcaption>
            </figure>
          ))}
        </div>
      </div>
    </>
  );
}
