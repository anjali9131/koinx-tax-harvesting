import React from "react";
import { formatCurrency, netGain } from "../utils/format";
import "./CapitalGainsCard.css";

function GainRow({ label, profits, losses, net }) {
  return (
    <div className="gain-row">
      <div className="gain-label">{label}</div>
      <div className="gain-cell">
        <span className="gain-value profit">{formatCurrency(profits)}</span>
      </div>
      <div className="gain-cell">
        <span className="gain-value loss">{formatCurrency(losses)}</span>
      </div>
      <div className="gain-cell">
        <span className={`gain-value net ${net >= 0 ? "profit" : "loss"}`}>
          {formatCurrency(net)}
        </span>
      </div>
    </div>
  );
}

function LoadingSkeleton() {
  return (
    <div className="skeleton-wrap">
      {[1, 2, 3, 4].map((i) => (
        <div key={i} className="skeleton-row">
          <div className="skeleton-cell pulse" />
          <div className="skeleton-cell pulse" />
          <div className="skeleton-cell pulse" />
          <div className="skeleton-cell pulse" />
        </div>
      ))}
    </div>
  );
}

export default function CapitalGainsCard({
  variant = "pre",
  gains,
  loading,
  error,
  savings,
}) {
  const isPre = variant === "pre";

  const renderContent = () => {
    if (loading) return <LoadingSkeleton />;
    if (error) return <div className="error-msg">Failed to load data</div>;
    if (!gains) return null;

    const { stcgNet, ltcgNet, total } = netGain(gains.stcg, gains.ltcg);

    return (
      <>
        <div className="gains-table">
          <div className="gains-header">
            <div className="gain-label" />
            <div className="gain-cell header-cell">Profits</div>
            <div className="gain-cell header-cell">Losses</div>
            <div className="gain-cell header-cell">Net Capital Gains</div>
          </div>
          <GainRow
            label="Short-Term"
            profits={gains.stcg.profits}
            losses={gains.stcg.losses}
            net={stcgNet}
          />
          <div className="row-divider" />
          <GainRow
            label="Long-Term"
            profits={gains.ltcg.profits}
            losses={gains.ltcg.losses}
            net={ltcgNet}
          />
        </div>

        <div className="realised-section">
          <div className="realised-label">Realised Capital Gains</div>
          <div className={`realised-value ${total >= 0 ? "profit" : "loss"}`}>
            {formatCurrency(total)}
          </div>
        </div>

        {!isPre && savings !== null && savings > 0 && (
          <div className="savings-banner">
            <span className="savings-icon">🎉</span>
            <span>
              You're going to save{" "}
              <strong>{formatCurrency(savings)}</strong> in taxes!
            </span>
          </div>
        )}
      </>
    );
  };

  return (
    <div className={`gains-card ${isPre ? "card-pre" : "card-after"}`}>
      <div className="card-header-row">
        <h2 className="card-title">
          {isPre ? "Pre-Harvesting" : "After Harvesting"}
        </h2>
        {!isPre && (
          <div className="after-badge">Live Preview</div>
        )}
      </div>
      {renderContent()}
    </div>
  );
}
