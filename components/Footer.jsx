
"use client";

export default function Footer({ show }) {
  return (
    <footer>
      <div className="footer-layout">

        {/* Left Side */}
        <div className="footer-left">
          <div className="eyebrow">
            Digital growth. Ads. Content.
          </div>

          <h2>
            Marketing Jugaad
            <span className="growth-arrow"> ↗</span>
          </h2>

          <div className="email-link">
            <a
              href="https://mail.google.com/mail/?view=cm&fs=1&to=marketing.jugad@gmail.com"
              target="_blank"
              rel="noopener noreferrer"
            >
              marketing.jugad@gmail.com ↗
            </a>
          </div>

          <div className="footer-links">
            <a href="#home">Back to top ↑</a>

            <span className="separator">·</span>

            <a
              href="https://www.instagram.com/marketing.jugad?jplx=YjZwbHg5Y3d2cnpl"
              target="_blank"
              rel="noopener noreferrer"
            >
              Instagram
            </a>

            <span className="separator">·</span>

            <button
              type="button"
              className="privacy-button"
              onClick={() =>
                show?.(
                  "Privacy",
                  "Information submitted through our contact form is stored in Google Sheets to process project inquiries and communicate with potential clients. For privacy-related questions, please contact marketing.jugad@gmail.com."
                )
              }
            >
              Privacy
            </button>
          </div>
        </div>

        {/* Right Side */}
        <div className="footer-credits">

          {/* Founders Credit */}
          <div className="credit-block">
            <span className="credit-label">
              Founded by
            </span>

            <span className="founders-name">
              Vasudha Malu &amp; Aishwarya Mundada
            </span>

            <span className="credit-tagline">
              Marketing Jugaad
            </span>
          </div>

          {/* Developer Credit */}
          <div className="credit-block">
            <span className="credit-label">
              Designed &amp; Developed by
            </span>

            <a
              href="https://rachixstudioweb.vercel.app/"
              target="_blank"
              rel="noopener noreferrer"
              className="studio-link"
            >
              Rachix Studio
              <span className="studio-arrow">↗</span>
            </a>

            <span className="credit-tagline">
              Crafting Digital Experiences.
            </span>
          </div>

        </div>
      </div>

      {/* Copyright */}
      <div className="copyright">
        © {new Date().getFullYear()} Marketing Jugaad.
        All rights reserved.
      </div>

      <style jsx>{`
        .footer-layout {
          display: flex;
          justify-content: space-between;
          align-items: center;
          gap: 30px;
          width: 100%;
        }

        .footer-left {
          text-align: left;
          min-width: 0;
        }

        .email-link {
          margin: 12px 0 18px;
          font-size: 14px;
          overflow-wrap: anywhere;
        }

        .email-link a,
        .footer-links a {
          color: inherit;
          transition: opacity 0.3s ease;
        }

        .email-link a:hover,
        .footer-links a:hover {
          opacity: 0.7;
        }

        .footer-links {
          display: flex;
          align-items: center;
          flex-wrap: wrap;
          gap: 8px;
          font-size: 13px;
        }

        .separator {
          opacity: 0.5;
        }

        .privacy-button {
          background: none;
          border: 0;
          padding: 0;
          color: inherit;
          font: inherit;
          cursor: pointer;
          transition: opacity 0.3s ease;
        }

        .privacy-button:hover {
          opacity: 0.7;
        }

        .growth-arrow {
          display: inline-block;
          animation: floatArrow 3s ease-in-out infinite;
        }

        /* Right Side Credits */

        .footer-credits {
          display: flex;
          flex-direction: column;
          align-items: flex-end;
          gap: 20px;
          min-width: 0;
        }

        .credit-block {
          display: flex;
          flex-direction: column;
          align-items: flex-end;
          text-align: right;
          gap: 5px;
        }

        .credit-label {
          font-size: 11px;
          letter-spacing: 0.5px;
          opacity: 0.7;
        }

        .founders-name {
          font-size: 17px;
          font-weight: 500;
          letter-spacing: -0.3px;
          line-height: 1.5;
          overflow-wrap: anywhere;
        }

        .credit-tagline {
          font-size: 10px;
          opacity: 0.6;
          letter-spacing: 0.3px;
        }

        /* Rachix Studio */

        .studio-link {
          position: relative;
          display: inline-flex;
          align-items: center;
          gap: 6px;
          color: inherit;
          font-size: 20px;
          font-weight: 600;
          letter-spacing: -0.5px;
          text-decoration: none;
          transition: opacity 0.3s ease;
        }

        .studio-link::after {
          content: "";
          position: absolute;
          left: 0;
          bottom: -4px;
          width: 0;
          height: 1px;
          background: currentColor;
          transition: width 0.3s ease;
        }

        .studio-link:hover::after {
          width: 100%;
        }

        .studio-link:hover {
          opacity: 0.85;
        }

        .studio-arrow {
          font-size: 14px;
          transition: transform 0.3s ease;
        }

        .studio-link:hover .studio-arrow {
          transform: translate(3px, -3px);
        }

        /* Copyright */

        .copyright {
          margin-top: 25px;
          padding-top: 15px;
          border-top: 1px solid currentColor;
          font-size: 11px;
          opacity: 0.55;
          text-align: left;
          line-height: 1.6;
        }

        @keyframes floatArrow {
          0%, 100% {
            transform: translate(0, 0);
          }

          50% {
            transform: translate(3px, -3px);
          }
        }

        /* Tablet Responsive */

        @media (max-width: 768px) {
          .footer-layout {
            flex-direction: column;
            align-items: flex-start;
            gap: 25px;
          }

          .footer-credits {
            align-self: flex-end;
            align-items: flex-end;
            gap: 18px;
            max-width: 100%;
          }

          .founders-name {
            font-size: 15px;
          }

          .studio-link {
            font-size: 17px;
          }

          .copyright {
            font-size: 10px;
          }
        }

        /* Mobile Responsive */

        @media (max-width: 480px) {
          .footer-layout {
            gap: 22px;
          }

          .email-link {
            font-size: 12px;
            margin: 10px 0 14px;
          }

          .footer-links {
            font-size: 12px;
            gap: 7px;
          }

          .footer-credits {
            gap: 16px;
          }

          .credit-label {
            font-size: 10px;
          }

          .founders-name {
            font-size: 14px;
          }

          .studio-link {
            font-size: 16px;
          }

          .credit-tagline {
            font-size: 9px;
          }

          .copyright {
            margin-top: 20px;
            padding-top: 12px;
          }
        }

        @media (prefers-reduced-motion: reduce) {
          .growth-arrow {
            animation: none;
          }

          .studio-link,
          .studio-arrow,
          .studio-link::after,
          .footer-links a,
          .privacy-button {
            transition: none;
          }
        }
      `}</style>
    </footer>
  );
}
