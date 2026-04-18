import React, { useState } from "react";
import "./InfoBanner.css";

export default function InfoBanner() {
  const [dismissed, setDismissed] = useState(false);
  if (dismissed) return null;

  return (
    <div className="info-banner">
      <div className="info-icon">ℹ️</div>
      <div className="info-text">
        <strong>Important:</strong> Tax-loss harvesting involves selling assets at a
        loss to offset capital gains. The calculations shown are estimates based on
        current holdings and should not be taken as financial advice.
      </div>
      <button className="info-close" onClick={() => setDismissed(true)}>
        ✕
      </button>
    </div>
  );
}
