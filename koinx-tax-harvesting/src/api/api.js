import { holdingsData, capitalGainsData } from "./mockData";

const delay = (ms) => new Promise((resolve) => setTimeout(resolve, ms));

export const fetchHoldings = async () => {
  await delay(800);
  return holdingsData;
};

export const fetchCapitalGains = async () => {
  await delay(600);
  return capitalGainsData;
};
