import { Link } from 'react-router-dom';

export default function Breadcrumb() {
  return (
    <div className="breadcrumb-bar">
      <div className="breadcrumb-inner">
        <Link to="/">Home</Link>
        <span className="breadcrumb-sep">›</span>
        <Link to="/guides">Trading Guides</Link>
        <span className="breadcrumb-sep">›</span>
        <span className="breadcrumb-current">
          Best AI Trading Software 2026
        </span>
      </div>
    </div>
  );
}
