import Image from "next/image";
import Header from "./Header";
import Motion from "./Motion";
import Ring, { type Room } from "./Ring";

const WA = "https://wa.me/6281238620082";

const ways = [
  { t: "Host your retreat", d: "Shalas, rooms and kitchen for your group.", img: "/img/retreat.webp" },
  { t: "Private retreat", d: "Your own rhythm, guided one-on-one.", img: "/img/meditation.webp" },
  { t: "Stay with us", d: "Wooden bungalows by the bamboo forest.", img: "/img/bungalow-bedroom.webp" },
  { t: "Enjoy a yoga class", d: "Mysore, Vinyasa and more, every day.", img: "/img/teachers3.webp" },
  { t: "1-on-1 services", d: "Coaching, osteopathy, astrology, hypnotherapy.", img: "/img/osteo2.webp" },
];

const rooms: Room[] = [
  { name: "Parvati Room", note: "Eco stay", img: "/img/parvati.webp" },
  { name: "Buddha Room", note: "Joglo", img: "/img/buddha.webp" },
  { name: "Bungalows", note: "Gladak teak", img: "/img/gladak.webp" },
  { name: "Wooden bedroom", note: "Private bath", img: "/img/bungalow-bedroom.webp" },
  { name: "Shakti Shala", note: "Indoor venue", img: "/img/shala1.webp" },
  { name: "Open-air shala", note: "Daily practice", img: "/img/shala2.webp" },
  { name: "Ubuntu Cafe", note: "Nourishing food", img: "/img/cafe.webp" },
];

const posts = [
  { d: "December 2, 2026", t: "Does the Practice End Here? Ageing, Setbacks and a New Spark on the Mat", img: "/img/blog-practice.webp" },
  { d: "November 26, 2026", t: "Yoga in Bali’s Rainy Season: Fewer Crowds, Deeper Practice", img: "/img/blog-rainy.webp" },
  { d: "November 19, 2026", t: "Burnout Is Real: How to Spot the Signs and Find Your Way Back", img: "/img/blog-burnout.webp" },
];

const Arrow = () => (
  <svg className="arrow" width="16" height="16" viewBox="0 0 16 16" fill="none" aria-hidden><path d="M2 8h12M9 3l5 5-5 5" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" /></svg>
);

export default function Home() {
  return (
    <>
      <Header />
      <Motion />
      <main>
        {/* HERO */}
        <section id="home" className="hero">
          <div className="hero-bg">
            <Image src="/img/mysore.webp" alt="Morning class in the open-air wooden shala at Ubuntu Bali" fill priority sizes="(max-aspect-ratio: 1/1) 340vh, 100vw" quality={90} />
          </div>
          <div className="hero-inner">
            <div className="hero-copy">
              <h1 className="script h1">
                <span className="line"><span>Yoga beyond</span></span>
                <span className="line"><span>asana</span></span>
              </h1>
              <p className="lead">An eco yoga retreat and wellness sanctuary in the green heart of Canggu, Bali.</p>
              <div className="hero-ctas">
                <a href={WA} target="_blank" rel="noopener" className="btn btn-light">Book your stay <Arrow /></a>
                <a href="#practice" className="btn btn-ghost"><span>Yoga schedule</span></a>
              </div>
            </div>
            <div className="stack3d">
              <div className="stack">
                <a href="#stay" className="sc sc-1">
                  <Image src="/img/parvati.webp" alt="Parvati room at Ubuntu Bali" fill sizes="(max-width:1023px) 90vw, 50vw" quality={90} priority />
                  <span>Bungalows</span>
                </a>
                <a href="#practice" className="sc sc-2">
                  <Image src="/img/shala2.webp" alt="Open-air yoga shala at Ubuntu Bali" fill sizes="(max-width:1023px) 90vw, 50vw" quality={90} priority />
                  <span>Open-air shala</span>
                </a>
                <a href="#stay" className="sc sc-3">
                  <Image src="/img/cafe.webp" alt="Ubuntu Cafe" fill sizes="(max-width:1023px) 90vw, 50vw" quality={90} priority />
                  <span>Ubuntu Cafe</span>
                </a>
              </div>
            </div>
          </div>
        </section>

        {/* EXPERIENCE */}
        <section id="experience" className="bg-cream">
          <div className="wrap frame exp">
            <div className="exp-top">
              <h2 className="script h2" data-reveal>Come experience the spirit &amp; magic of Bali</h2>
              <div className="stats">
                <div><b>3500</b><span>m² eco-sanctuary</span></div>
                <div><b>7</b><span>wooden bungalows</span></div>
                <div><b>1</b><span>bamboo forest &amp; river</span></div>
              </div>
            </div>
            <div className="cards">
              {ways.map((w) => (
                <a key={w.t} href={WA} target="_blank" rel="noopener" className="card3d" data-tilt="9">
                  <Image src={w.img} alt={w.t} fill sizes="(max-width:600px) 100vw, (max-width:1023px) 60vw, 70vw" quality={90} />
                  <span className="glare" />
                  <div className="body">
                    <h3 className="script h3">{w.t}</h3>
                    <p>{w.d}</p>
                  </div>
                </a>
              ))}
            </div>
          </div>
        </section>

        {/* COMMUNITY */}
        <section id="community" className="bg-sand">
          <div className="wrap frame comm">
            <div className="comm-intro">
              <div data-reveal>
                <h2 className="script h2">Together we create a better place</h2>
                <p className="lead muted">A community woven around yoga practice and education, conscious living and creative expression.</p>
              </div>
              <blockquote className="quote" data-reveal>
                “If you want to go faster, go alone. If you want to go further, go together.”
                <cite>Zulu proverb</cite>
              </blockquote>
              <a href={WA} target="_blank" rel="noopener" className="btn btn-dark" style={{ alignSelf: "flex-start" }} data-reveal>Meet us <Arrow /></a>
              <div className="comm-photo">
                <Image src="/img/img2147.webp" alt="Pool and tropical garden at Ubuntu Bali" fill sizes="(max-width:1023px) 100vw, 30vw" quality={90} />
              </div>
            </div>
            <div className="panels">
              <article className="panel">
                <Image src="/img/founders.webp" alt="Ubuntu Bali founders and partners joining hands" fill sizes="(max-width:1023px) 160vw, 100vw" quality={90} />
                <div className="body"><h3 className="script h3">Who we are</h3><p>The founders, the partners and their call to create Ubuntu.</p></div>
              </article>
              <article className="panel">
                <Image src="/img/teacher.webp" alt="Yoga teacher in the open-air shala" fill sizes="(max-width:1023px) 160vw, 100vw" quality={90} />
                <div className="body"><h3 className="script h3">Our teachers</h3><p>“Yoga changes the way we live our life and our relationships.” — T.K.V. Desikachar</p></div>
              </article>
              <article className="panel">
                <Image src="/img/team-shala.webp" alt="Ubuntu Bali team practising inversions in the shala" fill sizes="(max-width:1023px) 160vw, 100vw" quality={90} />
                <div className="body"><h3 className="script h3">Our team</h3><p>The people who make every stay feel like home.</p></div>
              </article>
            </div>
          </div>
        </section>

        {/* STAY */}
        <section id="stay" className="bg-ink">
          <div className="wrap frame stay">
            <Ring
              rooms={rooms}
              cta={<div style={{ display: "flex", gap: 14, alignItems: "center", flexWrap: "wrap" }}>
                <a href={WA} target="_blank" rel="noopener" className="btn btn-light">Check availability <Arrow /></a>
                <span className="hint">Drag to explore</span>
              </div>}
            >
              <h2 className="script h2" data-reveal>Step inside our wooden rooms</h2>
              <p className="lead" data-reveal style={{ color: "rgba(243,238,230,.78)" }}>Seven handcrafted bungalows, each with a private bathroom, set by a bamboo forest and a quiet river.</p>
            </Ring>
          </div>
        </section>

        {/* PRACTICE */}
        <section id="practice" className="bg-sand">
          <div className="wrap frame prac">
            <div className="prac-media">
              <Image src="/img/img3099.webp" alt="Ceremony in the shala at Ubuntu Bali" fill sizes="(max-width:1023px) 100vw, 90vw" quality={90} />
              <div className="float"><Image src="/img/mysore.webp" alt="Mysore class at Ubuntu Bali" fill sizes="(max-width:1023px) 90vw, 50vw" quality={90} /></div>
            </div>
            <div className="prac-side">
              <div className="prac-head" data-reveal>
                <h2 className="script h2">Practice with us</h2>
                <p className="lead muted">Daily classes in open-air wooden shalas, for every level.</p>
              </div>
              <div className="tiles">
                <a href={WA} target="_blank" rel="noopener" className="tile dark"><div className="row"><b>Class schedule</b><Arrow /></div><span>See this week’s classes</span></a>
                <a href={WA} target="_blank" rel="noopener" className="tile"><div className="row"><b>Prices &amp; offerings</b><Arrow /></div><span>Drop-ins and class passes</span></a>
                <a href={WA} target="_blank" rel="noopener" className="tile photo"><Image src="/img/shala1.webp" alt="" fill sizes="(max-width:1023px) 50vw, 25vw" quality={90} /><div className="row"><b>Rent our shala</b><Arrow /></div><span>For workshops and retreats</span></a>
                <a href={WA} target="_blank" rel="noopener" className="tile photo"><Image src="/img/coaching.webp" alt="" fill sizes="(max-width:1023px) 50vw, 25vw" quality={90} /><div className="row"><b>Ask us anything</b><Arrow /></div><span>Curious to know more?</span></a>
              </div>
            </div>
          </div>
        </section>

        {/* JOURNAL */}
        <section id="journal" className="bg-cream">
          <div className="wrap frame jour">
            <div className="jour-top">
              <h2 className="script h2" data-reveal>Thoughts worth sharing</h2>
              <a href={WA} target="_blank" rel="noopener" className="btn btn-dark" data-reveal>Talk to us <Arrow /></a>
            </div>
            <div className="posts">
              <div className="testi" data-tilt="6">
                <Image src="/img/guest.webp" alt="Ubuntu Bali guest" fill sizes="(max-width:1023px) 100vw, 70vw" quality={90} />
                <h3 className="script h3" style={{ margin: 0 }}>What yogis say</h3>
                <p>What they felt, found and took home from Ubuntu Bali.</p>
              </div>
              {posts.map((p) => (
                <article key={p.t} className="post" data-tilt="6">
                  <div className="pimg"><Image src={p.img} alt={p.t} fill sizes="(max-width:1023px) 100vw, 70vw" quality={90} /></div>
                  <div className="pbody"><h3>{p.t}</h3><time>{p.d}</time></div>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* CONTACT (last section, fits with footer) */}
        <section id="contact" className="bg-sand last">
          <div className="wrap contact">
            <div className="contact-copy">
              <h2 className="script h2" data-reveal>Sanctuary calls</h2>
              <p className="lead muted" data-reveal>Message us to book a stay, a class or your own retreat.</p>
              <ul className="checks" data-reveal><li>Yoga classes every day</li><li>Eco wooden bungalows</li><li>Retreat & shala rental</li><li>1-on-1 healing sessions</li></ul>
              <div className="cinfo" data-reveal>
                <div><b>Address</b>Jl. Bantan Kangin, Gg. Mangga VIII, Tibubeneng, Kuta Utara, Bali 80361</div>
                <div><b>WhatsApp</b><a href={WA} target="_blank" rel="noopener">+62 812 3862 0082</a></div>
              </div>
              <div className="cpics">
                <div><Image src="/img/buddha.webp" alt="Buddha Room at Ubuntu Bali" fill sizes="(max-width:1023px) 50vw, 30vw" quality={90} /></div>
                <div><Image src="/img/gladak.webp" alt="Gladak teak bungalow at Ubuntu Bali" fill sizes="(max-width:1023px) 50vw, 30vw" quality={90} /></div>
              </div>
              <div style={{ display: "flex", gap: 12, flexWrap: "wrap" }} data-reveal>
                <a href={WA} target="_blank" rel="noopener" className="btn btn-dark">Book now <Arrow /></a>
                <a href="https://maps.google.com/?q=Ubuntu+Bali+Tibubeneng" target="_blank" rel="noopener" className="btn btn-ghost"><span>Get directions</span></a>
              </div>
            </div>
            <div className="cmedia" data-tilt="5">
              <Image src="/img/damien-garden.webp" alt="Smiling guests and yogis together at Ubuntu Bali" fill sizes="(max-width:1023px) 160vw, 100vw" quality={90} />
              <a href="https://maps.google.com/?q=Ubuntu+Bali+Tibubeneng" target="_blank" rel="noopener" className="pin">
                <b>Find us in Tibubeneng</b>
                <span>Jl. Bantan Kangin, by the bamboo forest and river. Open in Maps.</span>
              </a>
            </div>
          </div>
        </section>
      </main>

      <footer className="footer">
        <div className="f-row">
          <a href="#home" className="f-brand" aria-label="Ubuntu Bali home">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src="/img/emblem-t.png" alt="" width={953} height={982} />
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src="/img/word-t.png" alt="Ubuntu Bali" className="word" width={1755} height={479} />
          </a>
          <nav className="f-links" aria-label="Footer">
            <a href="#experience">Experience</a>
            <a href="#community">Community</a>
            <a href="#stay">Stay</a>
            <a href="#practice">Practice</a>
            <a href="#journal">Journal</a>
            <a href="#contact">Contact</a>
          </nav>
          <div className="f-social">
            <a href="https://www.instagram.com/ubuntu_bali" target="_blank" rel="noopener" aria-label="Instagram">
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8"><rect x="3" y="3" width="18" height="18" rx="5" /><circle cx="12" cy="12" r="4" /><circle cx="17.5" cy="6.5" r="1" fill="currentColor" /></svg>
            </a>
            <a href="https://www.facebook.com/ubuntu.bali" target="_blank" rel="noopener" aria-label="Facebook">
              <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor"><path d="M14 8h3V4h-3a4 4 0 0 0-4 4v2H7v4h3v8h4v-8h3l1-4h-4V8z" /></svg>
            </a>
            <a href={WA} target="_blank" rel="noopener" aria-label="WhatsApp">
              <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor"><path d="M12 2a10 10 0 0 0-8.6 15.1L2 22l5-1.3A10 10 0 1 0 12 2zm5.3 14.2c-.2.6-1.3 1.2-1.8 1.2-.5.1-1 .2-3.3-.7-2.8-1.1-4.5-4-4.7-4.2-.1-.2-1.1-1.5-1.1-2.9s.7-2 1-2.3c.2-.3.5-.3.7-.3h.5c.2 0 .4 0 .6.5l.9 2.1c.1.2.1.4 0 .5l-.3.5-.4.5c-.1.1-.3.3-.1.6.2.3.8 1.3 1.7 2.1 1.2 1 2.1 1.3 2.4 1.5.3.1.5.1.6-.1l.9-1.1c.2-.3.4-.2.7-.1l2 1c.3.1.5.2.5.3.1.2.1.7-.1 1.3z" /></svg>
            </a>
          </div>
        </div>
        <div className="f-bot">
          <span>© 2026 Ubuntu Bali Yoga Retreat. All rights reserved.</span>
          <span>Jl. Bantan Kangin, Tibubeneng, Canggu, Bali</span>
        </div>
      </footer>
    </>
  );
}
