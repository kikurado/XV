"use client";

import { useEffect, useMemo, useRef, useState } from "react";

const EVENT_DATE = new Date("2026-08-22T19:00:00-06:00").getTime();

type Countdown = {
  days: number;
  hours: number;
  minutes: number;
  seconds: number;
};

function getCountdown(): Countdown {
  const distance = Math.max(0, EVENT_DATE - Date.now());
  return {
    days: Math.floor(distance / 86_400_000),
    hours: Math.floor((distance / 3_600_000) % 24),
    minutes: Math.floor((distance / 60_000) % 60),
    seconds: Math.floor((distance / 1_000) % 60),
  };
}

export default function Home() {
  const audioRef = useRef<HTMLAudioElement>(null);
  const [musicPlaying, setMusicPlaying] = useState(false);
  const [musicGateVisible, setMusicGateVisible] = useState(true);
  const [countdown, setCountdown] = useState<Countdown>({
    days: 0,
    hours: 0,
    minutes: 0,
    seconds: 0,
  });

  const countdownItems = useMemo(
    () => [
      ["Días", countdown.days],
      ["Horas", countdown.hours],
      ["Minutos", countdown.minutes],
      ["Segundos", countdown.seconds],
    ],
    [countdown],
  );

  useEffect(() => {
    setCountdown(getCountdown());
    const timer = window.setInterval(() => setCountdown(getCountdown()), 1000);
    return () => window.clearInterval(timer);
  }, []);

  useEffect(() => {
    const audio = audioRef.current;
    if (!audio) return;

    const tryAutoplay = async () => {
      try {
        await audio.play();
        setMusicPlaying(true);
        setMusicGateVisible(false);
      } catch {
        setMusicGateVisible(true);
      }
    };

    void tryAutoplay();
  }, []);

  async function openInvitationWithMusic() {
    const audio = audioRef.current;
    if (!audio) return;

    try {
      await audio.play();
      setMusicPlaying(true);
      setMusicGateVisible(false);
    } catch {
      setMusicPlaying(false);
    }
  }

  async function toggleMusic() {
    const audio = audioRef.current;
    if (!audio) return;

    if (audio.paused) {
      try {
        await audio.play();
      } catch {
        setMusicPlaying(false);
      }
    } else {
      audio.pause();
    }
  }

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) entry.target.classList.add("is-visible");
        });
      },
      { threshold: 0.14 },
    );

    document.querySelectorAll("[data-reveal]").forEach((element) =>
      observer.observe(element),
    );
    return () => observer.disconnect();
  }, []);

  return (
    <main>
      <audio
        ref={audioRef}
        className="music-audio"
        src="/audio/lesly-song.mp3"
        autoPlay
        preload="auto"
        loop
        onPlay={() => setMusicPlaying(true)}
        onPause={() => setMusicPlaying(false)}
      />

      {musicGateVisible && (
        <div
          className="music-gate"
          role="dialog"
          aria-modal="true"
          aria-labelledby="music-gate-title"
        >
          <div className="music-gate-card">
            <span className="music-gate-xv" aria-hidden="true">XV</span>
            <p>Mis XV años</p>
            <h2 id="music-gate-title">Lesly Naomi</h2>
            <button type="button" onClick={openInvitationWithMusic}>
              <span aria-hidden="true">▶</span>
              Abrir invitación con música
            </button>
          </div>
        </div>
      )}

      <button
        className={`music-fab ${musicPlaying ? "is-playing" : ""}`}
        type="button"
        onClick={toggleMusic}
        aria-label={musicPlaying ? "Pausar canción" : "Escuchar canción"}
        aria-pressed={musicPlaying}
      >
        <span aria-hidden="true">{musicPlaying ? "Ⅱ" : "▶"}</span>
      </button>

      <section className="hero" aria-labelledby="hero-title">
        <img
          className="hero-photo"
          src="/photos/lesly-hero.jpeg"
          alt="Lesly junto a un caballo"
        />
        <div className="hero-shade" />
        <img
          className="floral-corner floral-corner-hero"
          src="/decor/floral-corner.png"
          alt=""
          aria-hidden="true"
        />
        <div className="hero-flourish hero-flourish-left" aria-hidden="true">
          ❧
        </div>
        <div className="hero-flourish hero-flourish-right" aria-hidden="true">
          ❧
        </div>

        <div className="hero-content" data-reveal>
          <p className="eyebrow">Mis XV años</p>
          <h1 id="hero-title">
            <span>Lesly Naomi</span>
            <span>Vargas Duque</span>
          </h1>
          <div className="gold-divider" aria-hidden="true">
            <span />
            <b>✦</b>
            <span />
          </div>
          <p className="hero-date">22 · Agosto · 2026</p>
          <button
            className="song-cta"
            type="button"
            onClick={toggleMusic}
            aria-pressed={musicPlaying}
          >
            <span className="play-disc" aria-hidden="true">
              {musicPlaying ? "Ⅱ" : "▶"}
            </span>
            <span>
              {musicPlaying
                ? "Presiona para pausar mi canción"
                : "Presiona el botón para escuchar mi canción"}
            </span>
          </button>
          <a className="scroll-cue" href="#invitacion" aria-label="Continuar a la invitación">
            <span>Descubre mi invitación</span>
            <b aria-hidden="true">⌄</b>
          </a>
        </div>
      </section>

      <section className="invitation-section section-pad" id="invitacion">
        <div className="paper-glow" aria-hidden="true" />
        <img
          className="floral-corner floral-corner-invite"
          src="/decor/floral-corner.png"
          alt=""
          aria-hidden="true"
        />
        <div className="content-narrow" data-reveal>
          <p className="script-kicker">Con mucha alegría</p>
          <h2>Te invito a celebrar conmigo</h2>
          <p className="western-phrase">
            Ponte tus botas y tu sombrero y ven a celebrar este día tan especial conmigo.
          </p>

          <div className="xv-emblem" aria-label="Mis quince años">
            <span className="xv-word">Mis</span>
            <strong>XV</strong>
            <span className="xv-word xv-years">Años</span>
          </div>

          <div className="parents-card">
            <p>Con el amor y la bendición de mis papás</p>
            <h3>Erika Margarita Duque Pinales</h3>
            <span>&amp;</span>
            <h3>Juan Manuel Vargas</h3>
          </div>
        </div>
      </section>

      <section className="portrait-story section-pad">
        <div className="portrait-halo" data-reveal>
          <div className="portrait-frame">
            <img src="/photos/lesly-horse-1.jpeg" alt="Lesly abrazando a su caballo" />
          </div>
        </div>
        <div className="story-copy" data-reveal>
          <p className="script-kicker">Un sueño, una nueva etapa</p>
          <h2>Una noche para recordar</h2>
          <p>
            Hay momentos en la vida que se imaginan, se sueñan y se esperan con ilusión.
            Quiero compartir contigo el comienzo de esta etapa tan especial.
          </p>
        </div>
      </section>

      <section className="countdown-section section-pad" aria-labelledby="countdown-title">
        <div className="content-wide" data-reveal>
          <p className="script-kicker">La celebración comienza en</p>
          <h2 id="countdown-title">Falta muy poco</h2>
          <div className="countdown-grid" aria-live="polite">
            {countdownItems.map(([label, value]) => (
              <div className="countdown-item" key={label}>
                <strong>{String(value).padStart(2, "0")}</strong>
                <span>{label}</span>
              </div>
            ))}
          </div>
          <div className="date-lockup">
            <span>Sábado</span>
            <strong>22</strong>
            <span>Agosto · 2026</span>
          </div>
        </div>
      </section>

      <section className="venue-section section-pad" aria-labelledby="venue-title">
        <img
          className="venue-horseshoe"
          src="/decor/horseshoe.png"
          alt=""
          aria-hidden="true"
        />
        <div className="venue-layout">
          <div className="venue-photo-stack" data-reveal>
            <div className="venue-photo venue-photo-main">
              <img src="/photos/lesly-horse-3.jpeg" alt="Lesly con un caballo café" />
            </div>
            <div className="venue-photo venue-photo-small">
              <img src="/photos/lesly-horse-2.jpeg" alt="Lesly caminando junto a su caballo" />
            </div>
          </div>

          <div className="venue-copy" data-reveal>
            <p className="script-kicker">Lugar de la celebración</p>
            <h2 id="venue-title">Quinta Karen</h2>
            <div className="venue-time">7:00 <small>PM</small></div>
            <p className="venue-address">
              Colón 822
              <br />
              Santa Catarina
            </p>
            <a
              className="gold-button"
              href="https://maps.app.goo.gl/KSeCygtYEitnGKnA6?g_st=aw"
              target="_blank"
              rel="noreferrer"
            >
              <span aria-hidden="true">⌖</span>
              Ver ubicación
            </a>
          </div>
        </div>
      </section>

      <section className="program-section section-pad" aria-labelledby="program-title">
        <div className="program-shell" data-reveal>
          <p className="script-kicker">Nuestro programa</p>
          <h2 id="program-title">Una noche inolvidable</h2>
          <div className="timeline">
            <article className="timeline-item">
              <time dateTime="2026-08-22T19:00:00-06:00">7:00 PM</time>
              <div className="timeline-dot" aria-hidden="true" />
              <div>
                <h3>Recepción</h3>
                <p>Bienvenida en Quinta Karen</p>
              </div>
            </article>
            <article className="timeline-item">
              <time>Después</time>
              <div className="timeline-dot" aria-hidden="true" />
              <div>
                <h3>Cena y brindis</h3>
                <p>Compartiremos la mesa y nuestros mejores deseos</p>
              </div>
            </article>
            <article className="timeline-item">
              <time>Más tarde</time>
              <div className="timeline-dot" aria-hidden="true" />
              <div>
                <h3>Vals y baile</h3>
                <p>Botas listas para celebrar toda la noche</p>
              </div>
            </article>
          </div>
        </div>
      </section>

      <section className="details-section section-pad">
        <div className="details-grid details-grid-single">
          <article className="detail-card" data-reveal>
            <span className="detail-icon" aria-hidden="true">♛</span>
            <p className="script-kicker">Código de vestimenta</p>
            <h2>Formal vaquero</h2>
            <p>El rojo está reservado para la quinceañera.</p>
            <div className="avoid-color">
              <span aria-hidden="true" />
              Evitar el color rojo
            </div>
          </article>
        </div>
      </section>

      <section className="finale-section section-pad" aria-labelledby="finale-title">
        <img
          className="floral-corner floral-corner-finale"
          src="/decor/floral-corner.png"
          alt=""
          aria-hidden="true"
        />
        <div className="finale-grid">
          <div className="finale-copy" data-reveal>
            <p className="script-kicker">Será un gran honor</p>
            <h2 id="finale-title">Compartir contigo esta bella celebración</h2>
            <p>
              Guarda la fecha, ponte tus botas y tu sombrero. Tu compañía hará
              que esta noche sea todavía más especial.
            </p>
          </div>
          <div className="finale-photo" data-reveal>
            <img src="/photos/lesly-hero.jpeg" alt="Lesly posando junto a un caballo" />
            <span aria-hidden="true">XV</span>
          </div>
        </div>
        <footer>
          <p>Lesly Naomi Vargas Duque</p>
          <span>22 · 08 · 2026</span>
        </footer>
      </section>
    </main>
  );
}
