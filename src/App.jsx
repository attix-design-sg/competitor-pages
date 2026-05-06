import { Routes, Route, Navigate } from 'react-router-dom'
import Ticker from './components/layout/Ticker.jsx'
import Nav from './components/layout/Nav.jsx'
import HomePage from './components/home/HomePage.jsx'
import GuidesPage from './components/guides/GuidesPage.jsx'
import ArticlePage from './components/guides/ArticlePage.jsx'
import ProductsPage from './components/products/ProductsPage.jsx'
import Terminal from './components/product-detail/Terminal.jsx'
import WealthSeries from './components/product-detail/WealthSeries.jsx'
import WealthSeriesLite from './components/product-detail/WealthSeriesLite.jsx'
import MidasLink from './components/product-detail/MidasLink.jsx'
import AIOptionsAlerts from './components/product-detail/AIOptionsAlerts.jsx'
import OptionsAcademy from './components/product-detail/OptionsAcademy.jsx'
import Mentorship from './components/product-detail/Mentorship.jsx'
import Emerald from './components/product-detail/Emerald.jsx'
import Platinum from './components/product-detail/Platinum.jsx'
import TheSignal from './components/product-detail/TheSignal.jsx'
import ReferralPage from './components/referral/ReferralPage.jsx'
import PortfolioGraderPage from './components/tools/PortfolioGraderPage.jsx'
import RiskCalculatorPage from './components/tools/RiskCalculatorPage.jsx'
import QuizPage from './components/quiz/QuizPage.jsx'
import DarkPoolPage from './components/guides/dark-pool/DarkPoolPage.jsx'
import CompetitorIndex from './components/competitor/CompetitorIndex.jsx'
import WealthSeriesVsMotleyFool from './components/competitor/WealthSeriesVsMotleyFool.jsx'
import WealthSeriesVsBetterment from './components/competitor/WealthSeriesVsBetterment.jsx'
import WealthSeriesVsWealthfront from './components/competitor/WealthSeriesVsWealthfront.jsx'
import WealthSeriesVsTitan from './components/competitor/WealthSeriesVsTitan.jsx'
import TerminalVsUnusualWhales from './components/competitor/TerminalVsUnusualWhales.jsx'
import TerminalVsBlackBoxStocks from './components/competitor/TerminalVsBlackBoxStocks.jsx'
import TerminalVsBenzingaPro from './components/competitor/TerminalVsBenzingaPro.jsx'
import TerminalVsMarketChameleon from './components/competitor/TerminalVsMarketChameleon.jsx'
import TerminalVsThinkorswim from './components/competitor/TerminalVsThinkorswim.jsx'
import AIOptionsAlertsVsCheddarFlow from './components/competitor/AIOptionsAlertsVsCheddarFlow.jsx'
import AIOptionsAlertsVsFlowAlgo from './components/competitor/AIOptionsAlertsVsFlowAlgo.jsx'
import AIOptionsAlertsVsBenzingaOptions from './components/competitor/AIOptionsAlertsVsBenzingaOptions.jsx'
import AIOptionsAlertsVsMarketChameleon from './components/competitor/AIOptionsAlertsVsMarketChameleon.jsx'
import AIOptionsAlertsVsOptionsHawk from './components/competitor/AIOptionsAlertsVsOptionsHawk.jsx'

export default function App() {
  return (
    <>
      <Ticker />
      <Nav />
      <Routes>
        <Route path="/"        element={<HomePage />} />
        <Route path="/products" element={<ProductsPage />} />
        <Route path="/guides"         element={<GuidesPage />} />
        <Route path="/guides/article" element={<ArticlePage />} />

        <Route path="/products/terminal"          element={<Terminal />} />
        <Route path="/products/wealth-series"      element={<WealthSeries />} />
        <Route path="/products/wealth-series-lite" element={<WealthSeriesLite />} />
        <Route path="/products/midas-link"        element={<MidasLink />} />
        <Route path="/products/ai-options-alerts" element={<AIOptionsAlerts />} />
        <Route path="/products/options-academy"   element={<OptionsAcademy />} />
        <Route path="/products/mentorship"        element={<Mentorship />} />
        <Route path="/products/emerald"           element={<Emerald />} />
        <Route path="/products/platinum"          element={<Platinum />} />
        <Route path="/products/the-signal"        element={<TheSignal />} />

        <Route path="/referral" element={<ReferralPage />} />
        <Route path="/tools/portfolio-grader" element={<PortfolioGraderPage />} />
        <Route path="/tools/trade-planner"    element={<RiskCalculatorPage />} />
        <Route path="/tools" element={<Navigate to="/tools/portfolio-grader" replace />} />
        <Route path="/quiz"     element={<QuizPage />} />
        <Route path="/trading-guides/options/dark-pool-options-activity" element={<DarkPoolPage />} />

        <Route path="/competitor" element={<CompetitorIndex />} />
        <Route path="/competitor/wealth-series-vs-motley-fool" element={<WealthSeriesVsMotleyFool />} />
        <Route path="/competitor/wealth-series-vs-betterment"  element={<WealthSeriesVsBetterment />} />
        <Route path="/competitor/wealth-series-vs-wealthfront" element={<WealthSeriesVsWealthfront />} />
        <Route path="/competitor/wealth-series-vs-titan"       element={<WealthSeriesVsTitan />} />
        <Route path="/competitor/terminal-vs-unusual-whales"   element={<TerminalVsUnusualWhales />} />
        <Route path="/competitor/terminal-vs-blackbox-stocks"  element={<TerminalVsBlackBoxStocks />} />
        <Route path="/competitor/terminal-vs-benzinga-pro"     element={<TerminalVsBenzingaPro />} />
        <Route path="/competitor/terminal-vs-market-chameleon" element={<TerminalVsMarketChameleon />} />
        <Route path="/competitor/terminal-vs-thinkorswim"      element={<TerminalVsThinkorswim />} />
        <Route path="/competitor/ai-options-alerts-vs-cheddar-flow"     element={<AIOptionsAlertsVsCheddarFlow />} />
        <Route path="/competitor/ai-options-alerts-vs-flowalgo"         element={<AIOptionsAlertsVsFlowAlgo />} />
        <Route path="/competitor/ai-options-alerts-vs-benzinga-options" element={<AIOptionsAlertsVsBenzingaOptions />} />
        <Route path="/competitor/ai-options-alerts-vs-market-chameleon" element={<AIOptionsAlertsVsMarketChameleon />} />
        <Route path="/competitor/ai-options-alerts-vs-optionshawk"      element={<AIOptionsAlertsVsOptionsHawk />} />

        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </>
  )
}
