import { platforms } from '../../../data/article.js';

export default function ComparisonTable() {
  return (
    <div className="comparison-table-wrapper">
      <table className="comparison-table">
        <thead>
          <tr>
            <th>#</th>
            <th>Platform</th>
            <th>Best For</th>
            <th>Options Flow</th>
            <th>Dark Pools</th>
            <th>Price/mo</th>
          </tr>
        </thead>
        <tbody>
          {platforms.map((p) => (
            <tr key={p.rank} className={p.highlight ? 'highlight-row' : ''}>
              <td className="rank-cell">{p.rank}</td>
              <td>
                <div className="platform-cell">
                  <span className="platform-name">{p.name}</span>
                  {p.tag && <span className="editor-badge">{p.tag}</span>}
                </div>
              </td>
              <td>{p.bestFor}</td>
              <td>
                <span className={p.optionsFlow === '✗' ? 'cross-cell' : 'checkmark-cell'}>
                  {p.optionsFlow}
                </span>
              </td>
              <td>
                <span className={p.darkPools === '✗' ? 'cross-cell' : 'checkmark-cell'}>
                  {p.darkPools}
                </span>
              </td>
              <td className="price-cell">{p.price}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
