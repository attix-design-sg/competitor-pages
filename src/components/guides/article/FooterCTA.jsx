export default function FooterCTA({ onOpenPopup }) {
  return (
    <div className="footer-cta">
      <p className="footer-cta-eyebrow">2M+ Investors Already Subscribed</p>
      <h2>Subscribe to The Signal — Free</h2>
      <p>
        Market-moving intelligence every morning at 6:30 AM ET.
        No fluff. No credit card. Free forever.
      </p>
      <button className="btn-brand" onClick={onOpenPopup}>
        Subscribe to The Signal →
      </button>
    </div>
  );
}
