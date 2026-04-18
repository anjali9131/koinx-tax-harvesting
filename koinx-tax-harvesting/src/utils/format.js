export const formatCurrency = (value, decimals = 2) => {
  if (value === null || value === undefined) return "—";
  const abs = Math.abs(value);
  let formatted;
  if (abs >= 1e7) {
    formatted = (abs / 1e7).toFixed(2) + " Cr";
  } else if (abs >= 1e5) {
    formatted = (abs / 1e5).toFixed(2) + " L";
  } else {
    formatted = abs.toLocaleString("en-IN", {
      minimumFractionDigits: decimals,
      maximumFractionDigits: decimals,
    });
  }
  return `₹${value < 0 ? "-" : ""}${formatted}`;
};

export const formatSmallNumber = (value) => {
  if (value === null || value === undefined) return "—";
  if (Math.abs(value) < 0.0001 && value !== 0) {
    return value.toExponential(4);
  }
  if (Math.abs(value) >= 1000) {
    return value.toLocaleString("en-IN", { maximumFractionDigits: 4 });
  }
  return value.toPrecision(6).replace(/\.?0+$/, "");
};

export const formatGain = (value) => {
  if (Math.abs(value) < 0.001 && value !== 0) return value.toExponential(3);
  return formatCurrency(value);
};

export const netGain = (stcg, ltcg) => {
  const stcgNet = stcg.profits - stcg.losses;
  const ltcgNet = ltcg.profits - ltcg.losses;
  return { stcgNet, ltcgNet, total: stcgNet + ltcgNet };
};
