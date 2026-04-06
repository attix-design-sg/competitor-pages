export default function PageFooter() {
  return (
    <footer className="page-footer">
      <div className="page-footer-inner">
        <div className="page-footer-top">
          <div className="footer-brand-col">
            <a href="https://tradealgo.com" className="footer-logo">△ TradeAlgo</a>
            <p>Institutional-grade market intelligence for serious traders.</p>
          </div>

          <div>
            <p className="footer-col-heading">The Signal</p>
            <ul className="footer-col-links">
              <li><a href="https://tradealgo.com/the-signal">Subscribe Free</a></li>
              <li><a href="https://tradealgo.com/the-signal/archives">Archives</a></li>
              <li><a href="https://tradealgo.com/the-signal/today">Today's Brief</a></li>
              <li><a href="https://tradealgo.com/community">Community</a></li>
            </ul>
          </div>

          <div>
            <p className="footer-col-heading">Products</p>
            <ul className="footer-col-links">
              <li><a href="https://tradealgo.com/platform">TradeAlgo Platform</a></li>
              <li><a href="https://tradealgo.com/dark-pools">Dark Pool Scanner</a></li>
              <li><a href="https://tradealgo.com/options-flow">Options Flow</a></li>
              <li><a href="https://tradealgo.com/pricing">Pricing</a></li>
            </ul>
          </div>

          <div>
            <p className="footer-col-heading">Learn</p>
            <ul className="footer-col-links">
              <li><a href="https://tradealgo.com/trading-guides">Trading Guides</a></li>
              <li><a href="https://tradealgo.com/blog">Blog</a></li>
              <li><a href="https://tradealgo.com/webinars">Webinars</a></li>
              <li><a href="https://tradealgo.com/research">Research</a></li>
            </ul>
          </div>
        </div>

        <div className="page-footer-bottom">
          <p className="footer-copy">© 2026 TradeAlgo. All rights reserved.</p>
          <div className="footer-legal-links">
            <a href="https://tradealgo.com/privacy">Privacy Policy</a>
            <a href="https://tradealgo.com/terms">Terms of Service</a>
            <a href="https://tradealgo.com/disclaimer">Disclaimer</a>
            <a href="https://tradealgo.com/contact">Contact</a>
          </div>
        </div>
      </div>
    </footer>
  );
}
