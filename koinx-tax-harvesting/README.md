# KoinX – Tax Loss Harvesting Tool

A fully functional, responsive Tax Loss Harvesting interface built with React for the KoinX Frontend Intern assignment.

## 🚀 Live Demo

> Deploy to Vercel/Netlify — see setup instructions below.

## 📸 Screenshots

The app features:
- **Pre-Harvesting card** (dark background) – shows capital gains from API
- **After-Harvesting card** (blue gradient) – updates in real time as you select holdings
- **Holdings table** – sortable, selectable with checkboxes, with View All functionality
- **Savings banner** – appears when harvesting reduces your tax liability

## 🛠️ Setup & Installation

```bash
# Clone the repo
git clone https://github.com/<your-username>/koinx-tax-harvesting.git
cd koinx-tax-harvesting

# Install dependencies
npm install

# Start development server
npm start

# Build for production
npm run build
```

The app will open at `http://localhost:3000`.

## 🏗️ Project Structure

```
src/
├── api/
│   ├── api.js          # Mock API service (simulates network delay)
│   └── mockData.js     # Holdings + Capital Gains mock data
├── components/
│   ├── CapitalGainsCard.js / .css   # Pre/After cards
│   ├── HoldingsTable.js / .css      # Holdings table with checkboxes
│   └── InfoBanner.js / .css         # Dismissable info notice
├── context/
│   └── HarvestingContext.js         # Global state via useReducer
├── utils/
│   └── format.js                    # Number / currency formatters
├── App.js / App.css                 # Layout, navbar, page structure
└── index.js                         # Entry point
```

## ⚙️ Tech Stack

- **React 18** – UI rendering
- **useReducer + Context** – global state management
- **CSS Modules** (plain CSS per component) – scoped styles
- **Mock API** – `Promise`-based with simulated 600–800ms delay
- **Google Fonts** – Syne (headings) + DM Sans (body)
- Zero external component libraries

## 🧠 Business Logic

### Pre-Harvesting
- Reads from Capital Gains API
- `Net STCG = stcg.profits - stcg.losses`
- `Net LTCG = ltcg.profits - ltcg.losses`
- `Realised Capital Gains = Net STCG + Net LTCG`

### After-Harvesting (on checkbox selection)
- For each selected holding:
  - If `stcg.gain > 0` → add to `stcg.profits`
  - If `stcg.gain < 0` → add absolute value to `stcg.losses`
  - Same logic for `ltcg.gain`
- Savings banner shown only when pre-harvest total > post-harvest total

### Holdings Table
- Sorted by absolute total gain (descending) – highest-impact assets first
- First 5 rows shown by default; "View All" expands
- Select/deselect all checkbox in header (with indeterminate state)
- Clicking a row also toggles its checkbox
- "Amount to Sell" column populates with `totalHolding` on selection

## 💡 Assumptions

1. Each holding is uniquely identified by `coin + index` since the same ticker (e.g. "USDC") can appear multiple times with different contract addresses.
2. Holdings are sorted by `|stcg.gain + ltcg.gain|` descending — surfacing the highest-impact assets first for better UX.
3. The "Amount to Sell" is the full `totalHolding` of the asset (as per spec).
4. Very small numbers (< 0.0001) are displayed in scientific notation to avoid display clutter.

## 🌐 Deploy to Vercel

```bash
npm install -g vercel
vercel --prod
```

Or connect your GitHub repo at [vercel.com](https://vercel.com) for automatic deploys.

## 📋 Features Checklist

- [x] Capital gains pre/post harvesting cards
- [x] Real-time updates on checkbox selection
- [x] "You're going to save ₹X" banner
- [x] Holdings table with all required columns
- [x] Select / deselect all checkbox
- [x] "View All" holdings toggle
- [x] Loader states (skeleton UI)
- [x] Error states for API failures
- [x] Mobile responsive design
- [x] Clean component architecture
- [x] Context API for state management
