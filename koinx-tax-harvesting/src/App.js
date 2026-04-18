import React from "react";
import { HarvestingProvider, useHarvesting } from "./context/HarvestingContext";
import CapitalGainsCard from "./components/CapitalGainsCard";
import HoldingsTable from "./components/HoldingsTable";
import InfoBanner from "./components/InfoBanner";
import { netGain } from "./utils/format";
import "./App.css";

function Dashboard() {
  const { state, afterHarvesting } = useHarvesting();
  const { capitalGains, gainsLoading, gainsError } = state;

  const savings =
    capitalGains && afterHarvesting
      ? (() => {
          const pre = netGain(capitalGains.stcg, capitalGains.ltcg).total;
          const post = netGain(afterHarvesting.stcg, afterHarvesting.ltcg).total;
          return pre > post ? pre - post : null;
        })()
      : null;

  return (
    <div className="app-layout">
      {/* Navbar */}
      <header className="navbar">
        <div className="navbar-inner">
          <div className="navbar-logo">
            <span className="logo-k">K</span>
            <span className="logo-text">oinX</span>
          </div>
          <nav className="navbar-links">
            <a href="#" className="nav-link">Dashboard</a>
            <a href="#" className="nav-link active">Tax Harvesting</a>
            <a href="#" className="nav-link">Portfolio</a>
            <a href="#" className="nav-link">Reports</a>
          </nav>
          <button className="navbar-cta">Connect Wallet</button>
        </div>
      </header>

      <main className="main-content">
        <div className="page-header">
          <div className="page-header-left">
            <div className="page-breadcrumb">Tax Tools</div>
            <h1 className="page-title">Tax Loss Harvesting</h1>
            <p className="page-desc">
              Optimise your crypto tax liability by strategically realising losses to offset gains.
            </p>
          </div>
          <div className="page-header-right">
            <div className="tax-year-badge">FY 2024–25</div>
          </div>
        </div>

        <InfoBanner />

        {/* Capital Gains Cards */}
        <div className="cards-row">
          <CapitalGainsCard
            variant="pre"
            gains={capitalGains}
            loading={gainsLoading}
            error={gainsError}
          />
          <div className="cards-arrow">
            <div className="arrow-circle">→</div>
          </div>
          <CapitalGainsCard
            variant="after"
            gains={afterHarvesting}
            loading={gainsLoading}
            error={gainsError}
            savings={savings}
          />
        </div>

        {/* Holdings */}
        <HoldingsTable />
      </main>

      <footer className="footer">
        <p>© 2025 KoinX · Tax calculations are indicative only · Not financial advice</p>
      </footer>
    </div>
  );
}

export default function App() {
  return (
    <HarvestingProvider>
      <Dashboard />
    </HarvestingProvider>
  );
}
