
"use client";

import { useState } from "react";

export default function FAQ() {
  const [active, setActive] = useState(null);

  const faqs = [
    {
      question: "What services do you offer?",
      answer:
        "Content creation, social media management, advertising, e-commerce marketing, growth consultation and branding.",
    },
    {
      question: "Can I request a custom strategy?",
      answer:
        "Yes. Share your business goals with us to discuss a tailored marketing strategy.",
    },
    {
      question: "How much does advertising cost?",
      answer:
        "Budgets depend on your objectives, marketing channels and campaign scope.",
    },
    {
      question: "How do I get started?",
      answer:
        "Send a project inquiry using our contact section to discuss your requirements.",
    },
  ];

  return (
    <section className="faq" id="faq">
      <div className="eyebrow">09 / FAQs</div>

      <h2>Good questions.</h2>

      <p className="faq-description">
        Everything you need to know before we get started.
      </p>

      <div className="faq-list">
        {faqs.map((item, index) => (
          <div
            className={`faq-item ${
              active === index ? "active" : ""
            }`}
            key={index}
          >
            <button
              type="button"
              className="faq-question"
              aria-expanded={active === index}
              aria-controls={`faq-answer-${index}`}
              onClick={() =>
                setActive(active === index ? null : index)
              }
            >
              <span className="faq-number">
                0{index + 1}
              </span>

              <span className="question-text">
                {item.question}
              </span>

              <span className="faq-icon" aria-hidden="true">
                <span />
                <span />
              </span>
            </button>

            <div
              id={`faq-answer-${index}`}
              className="faq-answer"
              aria-hidden={active !== index}
            >
              <div className="answer-inner">
                <p>{item.answer}</p>
              </div>
            </div>
          </div>
        ))}
      </div>

      <style jsx>{`
        .faq {
          padding-top: 45px;
          padding-bottom: 45px;
        }

        .faq h2 {
          margin: 10px 0 6px;
        }

        .faq-description {
          font-size: 14px;
          opacity: 0.65;
          margin: 0 0 22px;
          line-height: 1.6;
        }

        .faq-list {
          width: 100%;
          display: flex;
          flex-direction: column;
          gap: 7px;
        }

        .faq-item {
          border-bottom: 1px solid rgba(128, 128, 128, 0.25);
          transition: background 0.3s ease;
        }

        .faq-question {
          width: 100%;
          display: flex;
          align-items: center;
          gap: 14px;
          padding: 16px 8px;
          border: none;
          background: transparent;
          color: inherit;
          font: inherit;
          text-align: left;
          cursor: pointer;
          transition: padding 0.3s ease;
        }

        .faq-question:hover {
          padding-left: 13px;
        }

        .faq-number {
          font-size: 11px;
          font-weight: 500;
          opacity: 0.5;
        }

        .question-text {
          flex: 1;
          font-size: 16px;
          font-weight: 500;
          line-height: 1.5;
        }

        .faq-icon {
          position: relative;
          width: 28px;
          height: 28px;
          border: 1px solid rgba(128, 128, 128, 0.3);
          border-radius: 50%;
          display: flex;
          justify-content: center;
          align-items: center;
          flex-shrink: 0;
          transition: transform 0.3s ease;
        }

        .faq-icon span {
          position: absolute;
          width: 10px;
          height: 1.5px;
          background: currentColor;
          transition: transform 0.3s ease;
        }

        .faq-icon span:last-child {
          transform: rotate(90deg);
        }

        .active .faq-icon span:last-child {
          transform: rotate(0deg);
        }

        .active .faq-icon {
          transform: rotate(180deg);
        }

        .faq-answer {
          display: grid;
          grid-template-rows: 0fr;
          opacity: 0;
          transition:
            grid-template-rows 0.35s ease,
            opacity 0.3s ease;
        }

        .active .faq-answer {
          grid-template-rows: 1fr;
          opacity: 1;
        }

        .answer-inner {
          min-height: 0;
          overflow: hidden;
        }

        .answer-inner p {
          margin: 0;
          padding: 0 35px 16px;
          font-size: 14px;
          line-height: 1.7;
          opacity: 0.75;
        }

        @media (max-width: 600px) {
          .faq {
            padding-top: 30px;
            padding-bottom: 30px;
          }

          .faq-list {
            gap: 3px;
          }

          .faq-description {
            font-size: 12px;
            margin-bottom: 15px;
          }

          .faq-question {
            padding: 13px 4px;
            gap: 10px;
          }

          .question-text {
            font-size: 14px;
          }

          .answer-inner p {
            font-size: 13px;
            padding: 0 25px 13px;
          }

          .faq-icon {
            width: 25px;
            height: 25px;
          }
        }

        @media (prefers-reduced-motion: reduce) {
          .faq * {
            transition: none !important;
          }
        }
      `}</style>
    </section>
  );
}
