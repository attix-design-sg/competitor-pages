const tocItems = [
  { num: "1", label: "What Is AI Trading Software?", anchor: "#what-is" },
  { num: "2", label: "Top 12 AI Trading Platforms Ranked", anchor: "#top-12" },
  { num: "3", label: "Why TradeAlgo Leads the Category", anchor: "#why-tradealgo" },
  { num: "4", label: "How to Choose the Right Platform", anchor: "#how-to-choose" },
  { num: "5", label: "FAQ", anchor: "#faq" },
];

export default function TableOfContents() {
  return (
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
  );
}
