import { useState } from 'react';
import { faqItems } from '../../../data/article.js';

export default function FAQ() {
  const [openIndex, setOpenIndex] = useState(null);

  const toggle = (i) => {
    setOpenIndex(openIndex === i ? null : i);
  };

  return (
    <section className="faq-section" id="faq">
      <h2>FAQ</h2>
      <div className="faq-list">
        {faqItems.map((item, i) => {
          const isOpen = openIndex === i;
          return (
            <div key={i} className="faq-item">
              <button
                className="faq-question"
                onClick={() => toggle(i)}
                aria-expanded={isOpen}
              >
                <span className="faq-question-text">{item.q}</span>
                <span className={`faq-icon${isOpen ? ' open' : ''}`}>+</span>
              </button>
              <div className={`faq-answer${isOpen ? ' open' : ''}`}>
                <div className="faq-answer-inner">{item.a}</div>
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
}
