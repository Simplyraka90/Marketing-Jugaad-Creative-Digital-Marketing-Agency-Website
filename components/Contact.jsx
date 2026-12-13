
"use client";

import { useState, useRef } from "react";

const services = [
  "Content Creation",
  "Social Media Management",
  "Meta Ads",
  "Google Ads",
  "E-commerce Marketing",
  "Growth Consultation",
  "Branding Strategies",
];

const budgets = [
  "Budget to discuss",
  "Under ₹15,000",
  "₹15,000–₹50,000",
  "Above ₹50,000",
];

export default function Contact() {
  const [status, setStatus] = useState("");
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);

  const submitting = useRef(false);

  async function submit(e) {
    e.preventDefault();

    if (submitting.current) return;

    const form = e.currentTarget;
    const data = Object.fromEntries(new FormData(form));

    submitting.current = true;

    setLoading(true);
    setStatus("");
    setSuccess(false);

    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(data),
      });

      const result = await response.json();

      if (!response.ok || result.success !== true) {
        throw new Error(
          result.message || "Submission failed."
        );
      }

      setSuccess(true);

      setStatus(
        "Thank you! Your inquiry has been submitted successfully. Our team will get back to you soon."
      );

      form.reset();

    } catch (error) {
      console.error("Contact Form Error:", error);

      setSuccess(false);

      setStatus(
        error.message ||
        "Unable to confirm submission. Please try again."
      );

    } finally {
      setLoading(false);
      submitting.current = false;
    }
  }

  return (
    <section className="contact split" id="contact">

      {/* Left Section */}
      <div className="contact-content">

        <div className="eyebrow">
          10 / Let's talk
        </div>

        <h2>
          Let's make your brand impossible to ignore.
        </h2>

        <p className="contact-description">
          Have a project in mind? Tell us about your
          business and let's build something impactful
          together.
        </p>

        <div className="contact-links">

          <a
            href="https://mail.google.com/mail/?view=cm&fs=1&to=marketing.jugad@gmail.com"
            target="_blank"
            rel="noopener noreferrer"
          >
            marketing.jugad@gmail.com
            <span>↗</span>
          </a>

          <a
            href="https://www.instagram.com/marketing.jugad?jplx=YjZwbHg5Y3d2cnpl"
            target="_blank"
            rel="noopener noreferrer"
          >
            Instagram
            <span>↗</span>
          </a>

        </div>

        <div className="availability">
          <span className="available-dot" />
          Available for new projects
        </div>

      </div>

      {/* Contact Form */}
      <form
        id="inquiry"
        onSubmit={submit}
        aria-busy={loading}
      >

        <input
          aria-label="Full name"
          name="Name"
          placeholder="Full name"
          autoComplete="name"
          maxLength={100}
          disabled={loading}
          required
        />

        <input
          aria-label="Business name"
          name="Business"
          placeholder="Business name"
          autoComplete="organization"
          maxLength={150}
          disabled={loading}
          required
        />

        <input
          aria-label="Email address"
          name="Email"
          placeholder="Email address"
          type="email"
          autoComplete="email"
          maxLength={150}
          disabled={loading}
          required
        />

        <input
          aria-label="Phone number"
          name="Phone"
          placeholder="Phone number"
          type="tel"
          autoComplete="tel"
          maxLength={20}
          disabled={loading}
        />

        {/* Services */}
        <select
          aria-label="Required service"
          name="Service"
          className="wide"
          defaultValue=""
          disabled={loading}
          required
        >
          <option value="" disabled>
            Select service
          </option>

          {services.map((service) => (
            <option key={service} value={service}>
              {service}
            </option>
          ))}
        </select>

        {/* Budget */}
        <select
          aria-label="Estimated budget"
          name="Budget"
          className="wide"
          defaultValue="Budget to discuss"
          disabled={loading}
        >
          {budgets.map((budget) => (
            <option key={budget} value={budget}>
              {budget}
            </option>
          ))}
        </select>

        {/* Project Description */}
        <textarea
          aria-label="Project description"
          name="Project"
          placeholder="Tell us about your project"
          className="wide"
          rows={4}
          maxLength={3000}
          disabled={loading}
          required
        />

        {/* Submit Button */}
        <button
          type="submit"
          className="pill wide submit-btn"
          disabled={loading}
        >
          {loading ? (
            <>
              <span
                className="spinner"
                aria-hidden="true"
              />
              Submitting inquiry...
            </>
          ) : (
            <>
              Send Project Inquiry
              <span className="submit-arrow">
                ↗
              </span>
            </>
          )}
        </button>

        {/* Response Message */}
        {status && (
          <div
            className={`wide form-status ${
              success ? "success" : "error"
            }`}
            role={success ? "status" : "alert"}
          >
            <span className="status-icon">
              {success ? "✓" : "!"}
            </span>

            <span>{status}</span>
          </div>
        )}

        <p className="privacy-note wide">
          Your information is submitted securely
          to process your project inquiry.
        </p>

      </form>

      <style jsx>{`
        .contact {
          display: grid;
          grid-template-columns:
            minmax(0, 1fr) minmax(0, 1fr);
          align-items: start;
          padding-top: 45px;
          padding-bottom: 45px;
          gap: 40px;
        }

        .contact-content {
          min-width: 0;
        }

        .contact-description {
          font-size: 14px;
          line-height: 1.7;
          opacity: 0.75;
          margin: 18px 0;
          max-width: 420px;
        }

        .contact-links {
          display: flex;
          flex-direction: column;
          align-items: flex-start;
          gap: 10px;
          margin: 20px 0;
          font-size: 14px;
          overflow-wrap: anywhere;
        }

        .contact-links a {
          display: inline-flex;
          align-items: center;
          gap: 6px;
          color: inherit;
          transition: opacity 0.3s ease;
        }

        .contact-links a span {
          transition: transform 0.3s ease;
        }

        .contact-links a:hover {
          opacity: 0.75;
        }

        .contact-links a:hover span {
          transform: translate(2px, -2px);
        }

        .availability {
          display: flex;
          align-items: center;
          gap: 9px;
          font-size: 12px;
          opacity: 0.85;
        }

        .available-dot {
          width: 8px;
          height: 8px;
          flex-shrink: 0;
          background: #4ade80;
          border-radius: 50%;
          animation: pulse 2s infinite;
        }

        #inquiry {
          display: grid;
          grid-template-columns:
            repeat(2, minmax(0, 1fr));
          gap: 12px;
          align-content: start;
          min-width: 0;
          width: 100%;
        }

        #inquiry input,
        #inquiry select,
        #inquiry textarea {
          display: block;
          width: 100%;
          min-width: 0;
          box-sizing: border-box;
          padding: 13px 15px;
          font-family: inherit;
          font-size: 14px;
          transition:
            border-color 0.3s ease,
            box-shadow 0.3s ease,
            opacity 0.3s ease;
        }

        #inquiry input:focus,
        #inquiry select:focus,
        #inquiry textarea:focus {
          outline: 2px solid #b5a17c;
          outline-offset: 2px;
        }

        #inquiry input:disabled,
        #inquiry select:disabled,
        #inquiry textarea:disabled {
          opacity: 0.65;
          cursor: not-allowed;
        }

        .wide {
          grid-column: 1 / -1;
        }

        textarea {
          resize: vertical;
          min-height: 100px;
        }

        .submit-btn {
          display: flex;
          align-items: center;
          justify-content: center;
          gap: 12px;
          width: 100%;
          padding: 15px 20px;
          cursor: pointer;
          transition:
            transform 0.3s ease,
            opacity 0.3s ease;
        }

        .submit-btn:hover:not(:disabled) {
          transform: translateY(-2px);
        }

        .submit-btn:active:not(:disabled) {
          transform: scale(0.98);
        }

        .submit-btn:disabled {
          opacity: 0.65;
          cursor: not-allowed;
        }

        .submit-arrow {
          display: inline-block;
          transition: transform 0.3s ease;
        }

        .submit-btn:hover .submit-arrow {
          transform: translate(3px, -3px);
        }

        .spinner {
          width: 16px;
          height: 16px;
          flex-shrink: 0;
          border: 2px solid currentColor;
          border-right-color: transparent;
          border-radius: 50%;
          animation: spin 0.7s linear infinite;
        }

        .form-status {
          display: flex;
          align-items: flex-start;
          gap: 10px;
          margin: 0;
          padding: 12px 15px;
          font-size: 13px;
          line-height: 1.6;
          border-radius: 6px;
          overflow-wrap: anywhere;
          animation: fadeUp 0.3s ease;
        }

        .status-icon {
          display: flex;
          align-items: center;
          justify-content: center;
          width: 20px;
          height: 20px;
          flex-shrink: 0;
          border: 1px solid currentColor;
          border-radius: 50%;
          font-size: 12px;
          font-weight: 600;
        }

        .success {
          background: #dcfce7;
          color: #166534;
          border: 1px solid #bbf7d0;
        }

        .error {
          background: #fee2e2;
          color: #991b1b;
          border: 1px solid #fecaca;
        }

        .privacy-note {
          margin: 0;
          text-align: center;
          font-size: 11px;
          line-height: 1.6;
          opacity: 0.65;
        }

        @keyframes spin {
          to {
            transform: rotate(360deg);
          }
        }

        @keyframes pulse {
          0% {
            box-shadow: 0 0 0 0 #4ade8060;
          }

          100% {
            box-shadow: 0 0 0 9px #4ade8000;
          }
        }

        @keyframes fadeUp {
          from {
            opacity: 0;
            transform: translateY(6px);
          }

          to {
            opacity: 1;
            transform: translateY(0);
          }
        }

        @media (min-width: 1600px) {
          .contact {
            gap: 60px;
          }
        }

        @media (max-width: 1024px) {
          .contact {
            gap: 30px;
          }
        }

        @media (max-width: 768px) {
          .contact {
            grid-template-columns: minmax(0, 1fr);
            padding-top: 30px;
            padding-bottom: 30px;
            gap: 25px;
          }

          .contact-description {
            max-width: 100%;
          }

          #inquiry input,
          #inquiry select,
          #inquiry textarea {
            font-size: 16px;
          }
        }

        @media (max-width: 480px) {
          #inquiry {
            grid-template-columns: minmax(0, 1fr);
            gap: 10px;
          }

          .contact-description,
          .contact-links {
            font-size: 13px;
          }

          .submit-btn {
            font-size: 13px;
            padding: 14px 16px;
          }

          .form-status {
            font-size: 12px;
          }
        }

        @media (prefers-reduced-motion: reduce) {
          .contact * {
            animation: none !important;
            transition: none !important;
          }
        }
      `}</style>

    </section>
  );
}
