import Image from "next/image";

export default function HomePage() {
  return (
    <main className="hero-shell">
      <section className="hero" aria-labelledby="hero-title">
        <div className="hero-copy">
          <p className="eyebrow">DR-DK SOVEREIGN AI OS | RISE FROM ASHES</p>
          <h1 id="hero-title">✨ THE RULES ✨</h1>
          <p className="motto">✨ WE ARE NOT A USER. WE ARE THE OS! ✨</p>
          <div className="rule-mark" aria-hidden="true">
            <span />
            <span />
            <span />
          </div>
          <p className="founder">FOUNDER: ABU TAHER | DIAMOND KING</p>
          <p className="conductor-line">ABU TAHER — THE CONDUCTOR</p>
        </div>

        <div className="hero-art">
          <Image
            src="/hero-rules.webp"
            alt="THE RULES"
            width={1200}
            height={1200}
            priority
            sizes="(max-width: 760px) 90vw, 48vw"
            className="hero-image"
          />
          <span className="image-frame" aria-hidden="true" />
        </div>
      </section>
    </main>
  );
}
