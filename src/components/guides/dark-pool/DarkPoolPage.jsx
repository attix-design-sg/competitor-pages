import { useState, useRef, useEffect } from 'react';
import { Link } from 'react-router-dom';
import Sidebar from '../Sidebar.jsx';
import EmailPopup from '../EmailPopup.jsx';
import PageFooter from '../../layout/PageFooter.jsx';
import DarkPoolBody from './DarkPoolBody.jsx';

const tocItems = [
  { num: '1', label: 'Key Takeaways', anchor: '#key-takeaways' },
  { num: '2', label: 'What Are Dark Pools and Why Do They Matter for Options Traders?', anchor: '#what-are-dark-pools' },
  { num: '3', label: 'How to Read Dark Pool Data: A Practical Framework', anchor: '#how-to-read' },
  { num: '4', label: 'Real Examples: Dark Pool Prints That Preceded Major Moves', anchor: '#real-examples' },
  { num: '5', label: "TradeAlgo's Dark Pool Scanner: Institutional Intelligence Made Accessible", anchor: '#tradealgo-scanner' },
  { num: '6', label: 'Combining Dark Pool Data with Options Flow: The Convergence Strategy', anchor: '#convergence-strategy' },
  { num: '7', label: 'Common Mistakes When Tracking Dark Pool Activity', anchor: '#common-mistakes' },
  { num: '8', label: 'Advanced Techniques: Dark Pool Sentiment Indicators', anchor: '#advanced-techniques' },
  { num: '9', label: 'Building Your Dark Pool Options Watchlist', anchor: '#watchlist' },
  { num: '10', label: 'The Bottom Line', anchor: '#bottom-line' },
  { num: '11', label: 'How TradeAlgo Helps', anchor: '#how-tradealgo-helps' },
  { num: '12', label: 'FAQ', anchor: '#faq' },
];

export default function DarkPoolPage() {
  const [popupOpen, setPopupOpen] = useState(false);
  const scrollTriggered = useRef(false);

  useEffect(() => {
    const handleScroll = () => {
      if (scrollTriggered.current) return;
      const articleEl = document.querySelector('.article-body');
      if (!articleEl) return;
      const articleTop = articleEl.offsetTop;
      const articleHeight = articleEl.offsetHeight;
      const scrolled = window.scrollY + window.innerHeight - articleTop;
      const depth = scrolled / articleHeight;
      if (depth >= 0.6) {
        scrollTriggered.current = true;
        setPopupOpen(true);
      }
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <>
      {/* Breadcrumb */}
      <div className="breadcrumb-bar">
        <div className="breadcrumb-inner">
          <Link to="/">Home</Link>
          <span className="breadcrumb-sep">›</span>
          <Link to="/guides">Trading Guides</Link>
          <span className="breadcrumb-sep">›</span>
          <span className="breadcrumb-current">Options</span>
          <span className="breadcrumb-sep">›</span>
          <span className="breadcrumb-current">Dark Pool Options Activity</span>
        </div>
      </div>

      <div className="page-wrapper">
        <main className="article-main">
          {/* Article Header */}
          <header className="article-header">
            <span className="category-badge">Options</span>
            <h1 className="article-title">
              Dark Pool Options Activity: How to Track Smart Money
            </h1>
            <p className="article-description">
              Dark pools account for 35–40% of U.S. equity volume. Here's how to read TRF prints,
              spot convergence with options flow, and use institutional footprints to find high-conviction
              setups before the move is obvious.
            </p>
            <div className="article-meta">
              <div className="meta-author">
                <div className="author-avatar">A</div>
                <div className="meta-author-info">
                  <span className="meta-author-name">Anthony Scott</span>
                  <span className="meta-author-title">Lead Editor &amp; Creative Strategist</span>
                </div>
              </div>
              <div className="meta-divider" />
              <span className="meta-item">📅 March 26, 2026</span>
              <div className="meta-divider" />
              <span className="meta-item">⏱ 14 min read</span>
              <div className="meta-divider" />
              <span className="meta-item">📝 4,100 words</span>
            </div>
          </header>

          {/* Table of Contents */}
          <nav className="toc" aria-label="Table of contents">
            <p className="toc-title">In This Guide</p>
            <ul className="toc-list">
              {tocItems.map((item) => (
                <li key={item.num}>
                  <a href={item.anchor}>
                    <span className="toc-num">{item.num}.</span>
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          <DarkPoolBody onOpenPopup={() => setPopupOpen(true)} />
        </main>

        <Sidebar onOpenPopup={() => setPopupOpen(true)} />
      </div>

      <PageFooter />
      <EmailPopup isOpen={popupOpen} onClose={() => setPopupOpen(false)} />
    </>
  );
}
