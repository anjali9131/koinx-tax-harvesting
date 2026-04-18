import React, { createContext, useContext, useReducer, useEffect } from "react";
import { fetchHoldings, fetchCapitalGains } from "../api/api";

const HarvestingContext = createContext(null);

const initialState = {
  holdings: [],
  capitalGains: null,
  selectedHoldings: new Set(),
  holdingsLoading: true,
  gainsLoading: true,
  holdingsError: null,
  gainsError: null,
  showAll: false,
};

function reducer(state, action) {
  switch (action.type) {
    case "SET_HOLDINGS":
      return { ...state, holdings: action.payload, holdingsLoading: false };
    case "SET_HOLDINGS_ERROR":
      return { ...state, holdingsError: action.payload, holdingsLoading: false };
    case "SET_CAPITAL_GAINS":
      return { ...state, capitalGains: action.payload, gainsLoading: false };
    case "SET_GAINS_ERROR":
      return { ...state, gainsError: action.payload, gainsLoading: false };
    case "TOGGLE_HOLDING": {
      const next = new Set(state.selectedHoldings);
      if (next.has(action.payload)) {
        next.delete(action.payload);
      } else {
        next.add(action.payload);
      }
      return { ...state, selectedHoldings: next };
    }
    case "SELECT_ALL": {
      const allKeys = action.payload;
      if (state.selectedHoldings.size === allKeys.length) {
        return { ...state, selectedHoldings: new Set() };
      }
      return { ...state, selectedHoldings: new Set(allKeys) };
    }
    case "TOGGLE_SHOW_ALL":
      return { ...state, showAll: !state.showAll };
    default:
      return state;
  }
}

export function HarvestingProvider({ children }) {
  const [state, dispatch] = useReducer(reducer, initialState);

  useEffect(() => {
    fetchHoldings()
      .then((data) => {
        // Sort: highest absolute gain first
        const sorted = [...data].sort(
          (a, b) => Math.abs(b.stcg.gain + b.ltcg.gain) - Math.abs(a.stcg.gain + a.ltcg.gain)
        );
        dispatch({ type: "SET_HOLDINGS", payload: sorted });
      })
      .catch((err) => dispatch({ type: "SET_HOLDINGS_ERROR", payload: err.message }));

    fetchCapitalGains()
      .then((data) => dispatch({ type: "SET_CAPITAL_GAINS", payload: data.capitalGains }))
      .catch((err) => dispatch({ type: "SET_GAINS_ERROR", payload: err.message }));
  }, []);

  // Compute after-harvesting gains
  const computeAfterHarvesting = () => {
    if (!state.capitalGains) return null;

    let stcgProfits = state.capitalGains.stcg.profits;
    let stcgLosses = state.capitalGains.stcg.losses;
    let ltcgProfits = state.capitalGains.ltcg.profits;
    let ltcgLosses = state.capitalGains.ltcg.losses;

    state.selectedHoldings.forEach((key) => {
      const holding = state.holdings.find((h, i) => getHoldingKey(h, i) === key);
      if (!holding) return;

      const stcgGain = holding.stcg.gain;
      const ltcgGain = holding.ltcg.gain;

      if (stcgGain > 0) stcgProfits += stcgGain;
      else stcgLosses += Math.abs(stcgGain);

      if (ltcgGain > 0) ltcgProfits += ltcgGain;
      else ltcgLosses += Math.abs(ltcgGain);
    });

    return {
      stcg: { profits: stcgProfits, losses: stcgLosses },
      ltcg: { profits: ltcgProfits, losses: ltcgLosses },
    };
  };

  const afterHarvesting = computeAfterHarvesting();

  return (
    <HarvestingContext.Provider value={{ state, dispatch, afterHarvesting }}>
      {children}
    </HarvestingContext.Provider>
  );
}

export const getHoldingKey = (holding, index) => `${holding.coin}-${index}`;

export function useHarvesting() {
  return useContext(HarvestingContext);
}
