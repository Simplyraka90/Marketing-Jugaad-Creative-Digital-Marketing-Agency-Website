
"use client";

export default function Hero() {
  return (
    <section className="hero" id="home">
      <div>
        <div className="eyebrow">
          Independent creative & digital agency / 01
        </div>

        <h1>
          Your brand,
          <br />
          <em>
            seen
            <br />
            everywhere.
          </em>
        </h1>

        <p>
          We turn attention into impact, creativity into
          conversions, and ambitious brands into
          unforgettable experiences.
        </p>

        <div className="hero-actions">
          <a className="pill" href="#contact">
            Start your growth journey ↗
          </a>

          <a href="#services">
            Explore services ↓
          </a>
        </div>

        {/* Developer Credit */}
        <div className="hero-developer">
          <span>Website by</span>

          <a
            href="https://rachixstudioweb.vercel.app/"
            target="_blank"
            rel="noopener noreferrer"
          >
            Rachix Studio
            <span className="dev-arrow">↗</span>
          </a>
        </div>
      </div>

      {/* Original Animated Visual */}
      <div className="visual">
        <svg
          aria-hidden="true"
          className="heroart"
          viewBox="0 0 400 400"
        >
          <defs>
            <linearGradient id="metal" x2="1" y2="1">
              <stop stopColor="#fff4d6" />
              <stop offset="1" stopColor="#b69c68" />
            </linearGradient>
          </defs>

          <g
            className="rings"
            fill="none"
            opacity=".35"
            stroke="#e5d8bb"
          >
            <circle
              cx="200"
              cy="200"
              r="145"
              strokeDasharray="3 12"
            />

            <circle cx="200" cy="200" r="115" />

            <circle
              cx="200"
              cy="55"
              fill="#e5d8bb"
              r="6"
            />
          </g>

          <path
            d="M85 305V130H115L200 230L310 90 M245 90H310V155 M290 215V305"
            fill="none"
            stroke="#776a50"
            strokeLinejoin="round"
            strokeWidth="27"
            transform="translate(8 10)"
          />

          <path
            className="hero-path"
            d="M85 305V130H115L200 230L310 90 M245 90H310V155 M290 215V305"
            fill="none"
            stroke="url(#metal)"
            strokeLinejoin="round"
            strokeWidth="25"
          />
        </svg>

        <div className="floatcard fc1">
          ✳ Creative thinking
          <br />
          <small>Strategy meets imagination.</small>
        </div>

        <div className="floatcard fc2">
          ↗ Growth mode
          <br />
          <small>Always moving forward.</small>
        </div>
      </div>

      <style jsx>{`
        .hero-actions {
          display: flex;
          align-items: center;
          flex-wrap: wrap;
          gap: 18px;
        }

        .hero-developer {
          display: flex;
          align-items: center;
          flex-wrap: wrap;
          gap: 6px;
          margin-top: 22px;
          font-size: 11px;
          letter-spacing: 0.4px;
          color: inherit;
        }

        .hero-developer > span {
          opacity: 0.55;
        }

        .hero-developer a {
          display: inline-flex;
          align-items: center;
          gap: 4px;
          color: inherit;
          font-weight: 500;
          text-decoration: none;
          opacity: 0.8;
          transition: opacity 0.3s ease;
        }

        .hero-developer a:hover {
          opacity: 1;
          text-decoration: underline;
          text-underline-offset: 4px;
        }

        .dev-arrow {
          display: inline-block;
          font-size: 10px;
          transition: transform 0.3s ease;
        }

        .hero-developer a:hover .dev-arrow {
          transform: translate(2px, -2px);
        }

        @media (max-width: 600px) {
          .hero-actions {
            gap: 14px;
          }

          .hero-developer {
            margin-top: 16px;
            font-size: 10px;
          }
        }

        @media (prefers-reduced-motion: reduce) {
          .hero-developer a,
          .dev-arrow {
            transition: none;
          }
        }
      `}</style>
    </section>
  );
}
