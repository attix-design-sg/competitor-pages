import { relatedGuides, categories } from '../../data/related.js';

export default function Sidebar({ onOpenPopup }) {
  return (
    <aside className="sidebar">
      {/* CTA Card */}
      <div className="sidebar-cta-card">
        <p className="sidebar-cta-eyebrow">Free Newsletter</p>
        <p className="sidebar-cta-title">The Signal</p>
        <p className="sidebar-cta-desc">
          Join 2M+ investors. Free market intel every morning at 6:30 AM ET.
        </p>
        <button className="btn-brand-full" onClick={onOpenPopup}>
          Subscribe to The Signal →
        </button>
      </div>

      {/* Related Guides */}
      <div className="sidebar-card">
        <p className="sidebar-card-title">Related Guides</p>
        <ul className="related-guides-list">
          {relatedGuides.map((guide) => (
            <li key={guide.num} className="related-guide-item">
              <span className="related-guide-num">{guide.num}</span>
              <span className="related-guide-title">{guide.title}</span>
            </li>
          ))}
        </ul>
      </div>

      {/* Browse Categories */}
      <div className="sidebar-card">
        <p className="sidebar-card-title">Browse Categories</p>
        <div className="category-chips">
          {categories.map((cat) => (
            <a
              key={cat.slug ?? 'all'}
              href={cat.slug ? `https://tradealgo.com/trading-guides/${cat.slug}` : 'https://tradealgo.com/trading-guides'}
              target="_blank"
              rel="noreferrer"
              className={`category-chip${cat.active ? ' active' : ''}`}
            >
              {cat.label}
            </a>
          ))}
        </div>
      </div>
    </aside>
  );
}
