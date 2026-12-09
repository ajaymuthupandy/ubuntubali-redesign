"use client";
import { useEffect } from "react";
import Lenis from "lenis";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

declare global { interface Window { __lenis?: Lenis } }

export default function Motion() {
  useEffect(() => {
    const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
    const lenis = new Lenis({ duration: 1.15, smoothWheel: !reduce });
    window.__lenis = lenis;
    lenis.on("scroll", ScrollTrigger.update);
    const tick = (t: number) => lenis.raf(t * 1000);
    gsap.ticker.add(tick);
    gsap.ticker.lagSmoothing(0);

    const headerH = () => parseFloat(getComputedStyle(document.documentElement).getPropertyValue("--header-h")) || 76;

    // Anchor navigation: land exactly on the section top under the fixed header
    const onClick = (e: MouseEvent) => {
      const a = (e.target as HTMLElement).closest('a[href^="#"]') as HTMLAnchorElement | null;
      if (!a) return;
      const id = a.getAttribute("href")!.slice(1);
      const el = id ? document.getElementById(id) : null;
      if (!el) return;
      e.preventDefault();
      document.dispatchEvent(new Event("menu:close"));
      const y = id === "home" ? 0 : el.getBoundingClientRect().top + window.scrollY - headerH();
      lenis.scrollTo(Math.round(y), { duration: 1.2, force: true });
      history.replaceState(null, "", `#${id}`);
    };
    document.addEventListener("click", onClick);

    // Header: transparent over the hero, solid everywhere after it
    const header = document.querySelector(".header");
    const setSolid = () => {
      const h = document.getElementById("home")?.offsetHeight ?? innerHeight;
      header?.classList.toggle("solid", scrollY > h - headerH() - 4);
    };
    setSolid();
    lenis.on("scroll", setSolid);
    addEventListener("scroll", setSolid, { passive: true });

    const ctx = gsap.context(() => {
      // Active nav link
      document.querySelectorAll<HTMLElement>("main > section[id]").forEach((sec) => {
        ScrollTrigger.create({
          trigger: sec, start: "top center", end: "bottom center",
          onToggle: (s) => {
            if (!s.isActive) return;
            document.querySelectorAll(".nav a.link").forEach((l) => l.classList.toggle("active", l.getAttribute("href") === `#${sec.id}`));
          },
        });
      });

      if (reduce) return;

      // Hero intro: letters rise with 3D rotation
      gsap.from(".hero h1 .line > span", { yPercent: 110, rotateX: -70, opacity: 0, duration: 1.3, stagger: .12, ease: "expo.out", delay: .15 });
      gsap.from(".hero .lead, .hero-ctas", { y: 24, opacity: 0, duration: 1, stagger: .1, delay: .6, ease: "power3.out" });
      gsap.from(".stack .sc", { y: 160, rotateX: -50, rotateY: 30, opacity: 0, duration: 1.6, stagger: .14, delay: .35, ease: "expo.out", clearProps: "opacity" });
      // Cards fan out further as you scroll away (stays inside the hero, which clips)
      gsap.to(".sc-1", { xPercent: -14, ease: "none", scrollTrigger: { trigger: "#home", start: "top top", end: "bottom top", scrub: true } });
      gsap.to(".sc-3", { xPercent: 14, ease: "none", scrollTrigger: { trigger: "#home", start: "top top", end: "bottom top", scrub: true } });
      // Hero video gently zooms as you leave
      gsap.to(".hero-bg img", { scale: 1.12, ease: "none", scrollTrigger: { trigger: "#home", start: "top top", end: "bottom top", scrub: true } });

      // Generic reveals (stay inside their own section; play once)
      gsap.utils.toArray<HTMLElement>("[data-reveal]").forEach((el) => {
        gsap.from(el, { y: 36, opacity: 0, duration: 1, ease: "power3.out", scrollTrigger: { trigger: el, start: "top 92%", once: true } });
      });

      // Experience cards fly in with 3D flip
      gsap.from(".card3d", {
        rotateY: -55, rotateX: 12, z: -200, opacity: 0, transformOrigin: "left center", duration: 1.3, stagger: .1, ease: "expo.out",
        scrollTrigger: { trigger: ".cards", start: "top 85%", once: true },
      });
      gsap.from(".stats b", { textContent: 0, duration: 1.6, ease: "power2.out", snap: { textContent: 1 }, scrollTrigger: { trigger: ".stats", start: "top 90%", once: true } });

      // Community panels unfold like pages
      gsap.from(".panel", {
        rotateX: 28, y: 60, opacity: 0, duration: 1.2, stagger: .14, ease: "expo.out",
        scrollTrigger: { trigger: ".panels", start: "top 85%", once: true },
      });
      gsap.utils.toArray<HTMLElement>(".panel img").forEach((img) => {
        gsap.fromTo(img, { yPercent: -6, scale: 1.14 }, { yPercent: 6, scale: 1.14, ease: "none", scrollTrigger: { trigger: img.parentElement, start: "top bottom", end: "bottom top", scrub: true } });
      });

      // Stay: ring swings in
      gsap.from(".ring3d", { rotateX: -40, scale: .7, opacity: 0, duration: 1.6, ease: "expo.out", scrollTrigger: { trigger: "#stay", start: "top 70%", once: true } });

      // Practice: clip reveal + floating photo depth parallax (contained by overflow:clip)
      gsap.from(".prac-media", { clipPath: "inset(12% 12% 12% 12% round 22px)", duration: 1.4, ease: "expo.out", scrollTrigger: { trigger: "#practice", start: "top 75%", once: true } });
      gsap.fromTo(".prac-media .float", { y: 40, rotate: 4 }, { y: -20, rotate: -2, ease: "none", scrollTrigger: { trigger: "#practice", start: "top bottom", end: "bottom top", scrub: true } });
      gsap.from(".tile", { y: 40, rotateX: -30, opacity: 0, duration: 1, stagger: .08, ease: "expo.out", scrollTrigger: { trigger: ".tiles", start: "top 90%", once: true } });

      // Journal cards
      gsap.from(".posts > *", { rotateY: 18, opacity: 0, duration: 1.2, stagger: .1, ease: "expo.out", scrollTrigger: { trigger: ".posts", start: "top 88%", once: true } });
    });

    // 3D tilt (cards, posts) with glare
    const tilts = Array.from(document.querySelectorAll<HTMLElement>("[data-tilt]"));
    const handlers = tilts.map((el) => {
      const max = Number(el.dataset.tilt || 10);
      const move = (e: PointerEvent) => {
        const r = el.getBoundingClientRect();
        const px = (e.clientX - r.left) / r.width, py = (e.clientY - r.top) / r.height;
        gsap.to(el, { rotateY: (px - .5) * max * 2, rotateX: (.5 - py) * max * 2, transformPerspective: 1000, duration: .5, ease: "power2.out" });
        el.style.setProperty("--gx", `${px * 100}%`); el.style.setProperty("--gy", `${py * 100}%`);
      };
      const leave = () => gsap.to(el, { rotateX: 0, rotateY: 0, duration: .8, ease: "elastic.out(1,.5)" });
      if (!reduce && matchMedia("(hover: hover)").matches) { el.addEventListener("pointermove", move); el.addEventListener("pointerleave", leave); }
      return () => { el.removeEventListener("pointermove", move); el.removeEventListener("pointerleave", leave); };
    });

    // Hero photo stack turns with the pointer in 3D
    const stack = document.querySelector<HTMLElement>(".stack");
    const heroMove = (e: PointerEvent) => {
      if (!stack || reduce) return;
      const x = e.clientX / innerWidth - .5, y = e.clientY / innerHeight - .5;
      gsap.to(stack, { rotateY: -10 + x * 26, rotateX: 5 - y * 18, duration: 1.2, ease: "power3.out" });
    };
    const hero = document.getElementById("home");
    hero?.addEventListener("pointermove", heroMove);

    // Land correctly when the page opens with a hash
    if (location.hash) {
      const el = document.getElementById(location.hash.slice(1));
      if (el) setTimeout(() => lenis.scrollTo(el.getBoundingClientRect().top + scrollY - (el.id === "home" ? 0 : headerH()), { immediate: true }), 120);
    }
    const ro = new ResizeObserver(() => ScrollTrigger.refresh());
    ro.observe(document.body);

    return () => {
      ro.disconnect();
      removeEventListener("scroll", setSolid);
      hero?.removeEventListener("pointermove", heroMove);
      handlers.forEach((h) => h());
      document.removeEventListener("click", onClick);
      ctx.revert();
      gsap.ticker.remove(tick);
      lenis.destroy();
    };
  }, []);
  return null;
}
