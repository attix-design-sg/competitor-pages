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
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </>
  )
}
