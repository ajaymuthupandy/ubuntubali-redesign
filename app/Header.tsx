"use client";
import { useEffect, useState } from "react";

const links = [
  ["#experience", "Experience"],
  ["#community", "Community"],
  ["#stay", "Stay"],
  ["#practice", "Practice"],
  ["#journal", "Journal"],
  ["#contact", "Contact"],
];

export default function Header() {
  const [open, setOpen] = useState(false);
  useEffect(() => {
    const close = () => setOpen(false);
    document.addEventListener("menu:close", close);
    return () => document.removeEventListener("menu:close", close);
  }, []);
  useEffect(() => {
    if (open) window.__lenis?.stop(); else window.__lenis?.start();
  }, [open]);

  return (
    <>
      <header className={`header${open ? " solid" : ""}`}>
        <a href="#home" className="brand" aria-label="Ubuntu Bali home">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src="/img/emblem-b.png" alt="" width={953} height={982} />
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src="/img/word-b.png" alt="Ubuntu Bali, Yoga Beyond Asana" className="word" width={1755} height={487} />
        </a>
        <nav className="nav" aria-label="Main">
          {links.map(([h, l]) => <a key={h} href={h} className="link">{l}</a>)}
          <a href="https://wa.me/6281238620082" target="_blank" rel="noopener" className="btn btn-dark">Book now</a>
        </nav>
        <button className="burger" aria-label={open ? "Close menu" : "Open menu"} aria-expanded={open} onClick={() => setOpen((o) => !o)}>
          <span style={open ? { transform: "translateY(7px) rotate(45deg)" } : undefined} />
          <span style={open ? { opacity: 0 } : undefined} />
          <span style={open ? { transform: "translateY(-7px) rotate(-45deg)" } : undefined} />
        </button>
      </header>
      <div className={`mnav${open ? " open" : ""}`} aria-hidden={!open}>
        {links.map(([h, l]) => <a key={h} href={h} tabIndex={open ? 0 : -1}>{l}</a>)}
        <a href="https://wa.me/6281238620082" target="_blank" rel="noopener" className="btn btn-dark" tabIndex={open ? 0 : -1}>Book now</a>
      </div>
    </>
  );
}
