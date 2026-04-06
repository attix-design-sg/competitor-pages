export default function InlineCTA({ onOpenPopup }) {
  return (
    <div className="inline-cta">
      <p className="inline-cta-eyebrow">Free Daily Newsletter</p>
      <h3>Get The Signal — Every Morning at 6:30 AM ET</h3>
      <p>
        Join 2M+ investors who start their day with The Signal.
        Free market intel, delivered before the open.
      </p>
      <button className="btn-brand" onClick={onOpenPopup}>
        Subscribe to The Signal →
      </button>
    </div>
  );
}
