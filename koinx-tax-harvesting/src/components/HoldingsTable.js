import React from "react";
import { useHarvesting, getHoldingKey } from "../context/HarvestingContext";
import { formatCurrency, formatSmallNumber, formatGain } from "../utils/format";
import "./HoldingsTable.css";

const INITIAL_VISIBLE = 5;

function CoinCell({ holding }) {
  return (
    <div className="coin-cell">
      <div className="coin-logo-wrap">
        <img
          src={holding.logo}
          alt={holding.coin}
          className="coin-logo"
          onError={(e) => {
            e.target.onerror = null;
            e.target.src = `https://via.placeholder.com/32/2a2f3e/6366f1?text=${holding.coin[0]}`;
          }}
        />
      </div>
      <div className="coin-info">
        <span className="coin-symbol">{holding.coin}</span>
        <span className="coin-name">{holding.coinName}</span>
      </div>
    </div>
  );
}

function GainPill({ value }) {
  if (value === null || value === undefined || value === 0) {
    return <span className="gain-pill neutral">₹0.00</span>;
  }
  const isPos = value > 0;
  return (
    <span className={`gain-pill ${isPos ? "positive" : "negative"}`}>
      {isPos ? "+" : ""}
      {formatGain(value)}
    </span>
  );
}

function SkeletonRow() {
  return (
    <tr className="skeleton-tr">
      {[...Array(7)].map((_, i) => (
        <td key={i}>
          <div className="skeleton-td pulse" />
        </td>
      ))}
    </tr>
  );
}

export default function HoldingsTable() {
  const { state, dispatch } = useHarvesting();
  const { holdings, holdingsLoading, holdingsError, selectedHoldings, showAll } = state;

  const visibleHoldings = showAll ? holdings : holdings.slice(0, INITIAL_VISIBLE);
  const allVisibleKeys = visibleHoldings.map((h, i) => getHoldingKey(h, i));
  const allSelected =
    allVisibleKeys.length > 0 &&
    allVisibleKeys.every((k) => selectedHoldings.has(k));
  const someSelected = allVisibleKeys.some((k) => selectedHoldings.has(k));

  const handleSelectAll = () => {
    dispatch({ type: "SELECT_ALL", payload: allVisibleKeys });
  };

  if (holdingsError) {
    return (
      <div className="table-error">
        <span>⚠️</span> Failed to load holdings: {holdingsError}
      </div>
    );
  }

  return (
    <div className="holdings-section">
      <div className="holdings-header">
        <div className="holdings-title-row">
          <h2 className="holdings-title">Holdings</h2>
          {selectedHoldings.size > 0 && (
            <div className="selection-badge">
              {selectedHoldings.size} selected
            </div>
          )}
        </div>
        <p className="holdings-subtitle">
          Select assets to simulate tax-loss harvesting impact
        </p>
      </div>

      <div className="table-wrapper">
        <table className="holdings-table">
          <thead>
            <tr>
              <th className="th-check">
                <label className="checkbox-wrap">
                  <input
                    type="checkbox"
                    checked={allSelected}
                    ref={(el) => {
                      if (el) el.indeterminate = someSelected && !allSelected;
                    }}
                    onChange={handleSelectAll}
                    disabled={holdingsLoading}
                  />
                  <span className="custom-check" />
                </label>
              </th>
              <th className="th-asset">Asset</th>
              <th className="th-holdings">Holdings</th>
              <th className="th-price">Current Price</th>
              <th className="th-stcg">Short-Term Gain</th>
              <th className="th-ltcg">Long-Term Gain</th>
              <th className="th-amount">Amount to Sell</th>
            </tr>
          </thead>
          <tbody>
            {holdingsLoading
              ? [...Array(5)].map((_, i) => <SkeletonRow key={i} />)
              : visibleHoldings.map((holding, idx) => {
                  const key = getHoldingKey(holding, idx);
                  const selected = selectedHoldings.has(key);
                  return (
                    <tr
                      key={key}
                      className={`holding-row ${selected ? "row-selected" : ""}`}
                      onClick={() =>
                        dispatch({ type: "TOGGLE_HOLDING", payload: key })
                      }
                    >
                      <td className="td-check" onClick={(e) => e.stopPropagation()}>
                        <label
                          className="checkbox-wrap"
                          onClick={(e) => e.stopPropagation()}
                        >
                          <input
                            type="checkbox"
                            checked={selected}
                            onChange={() =>
                              dispatch({ type: "TOGGLE_HOLDING", payload: key })
                            }
                          />
                          <span className="custom-check" />
                        </label>
                      </td>
                      <td>
                        <CoinCell holding={holding} />
                      </td>
                      <td>
                        <div className="holdings-cell">
                          <span className="holdings-amount">
                            {formatSmallNumber(holding.totalHolding)}{" "}
                            {holding.coin}
                          </span>
                          <span className="holdings-avg">
                            Avg: {formatCurrency(holding.averageBuyPrice)}
                          </span>
                        </div>
                      </td>
                      <td>
                        <span className="price-value">
                          {formatCurrency(holding.currentPrice)}
                        </span>
                      </td>
                      <td>
                        <div className="gain-cell-block">
                          <GainPill value={holding.stcg.gain} />
                          <span className="balance-label">
                            {formatSmallNumber(holding.stcg.balance)} {holding.coin}
                          </span>
                        </div>
                      </td>
                      <td>
                        <div className="gain-cell-block">
                          <GainPill value={holding.ltcg.gain} />
                          <span className="balance-label">
                            {formatSmallNumber(holding.ltcg.balance)} {holding.coin}
                          </span>
                        </div>
                      </td>
                      <td>
                        {selected ? (
                          <div className="amount-sell">
                            <span className="amount-value">
                              {formatSmallNumber(holding.totalHolding)}
                            </span>
                            <span className="amount-coin">{holding.coin}</span>
                          </div>
                        ) : (
                          <span className="amount-empty">—</span>
                        )}
                      </td>
                    </tr>
                  );
                })}
          </tbody>
        </table>
      </div>

      {!holdingsLoading && holdings.length > INITIAL_VISIBLE && (
        <div className="view-all-row">
          <button
            className="view-all-btn"
            onClick={() => dispatch({ type: "TOGGLE_SHOW_ALL" })}
          >
            {showAll ? (
              <>
                <span>Show Less</span>
                <span className="btn-arrow">↑</span>
              </>
            ) : (
              <>
                <span>View All {holdings.length} Holdings</span>
                <span className="btn-arrow">↓</span>
              </>
            )}
          </button>
        </div>
      )}
    </div>
  );
}
