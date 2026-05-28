# KoinX - Tax Loss Harvesting Tool

A responsive, polished Tax Loss Harvesting dashboard built with React + TypeScript + Tailwind CSS.

> Completed for the KoinX Frontend Intern Assignment.

---

## Overview

This project simulates a tax loss harvesting workflow for crypto holdings. It compares pre-harvesting capital gains with after-harvesting totals, updates in real-time when assets are selected, and displays projected savings when tax liability is reduced.

---

## Live Demo

[View Deployed App ->](#) _(replace with your Vercel/Netlify URL)_

---

## Screenshots

> Add screenshots after deploying. Recommended: one dashboard view and one selection view with savings visible.

---

## Features

- Pre & After Harvesting Cards with short-term and long-term gains
- Real-time selection updates when holdings are checked or unchecked
- Savings summary shown only when net realised gains decrease
- Holdings table with row selection, select-all checkbox, and indeterminate header state
- Amount to Sell shown for selected holdings as `currentPrice * holdings`
- View All / Show Less toggle for asset list expansion
- Mobile-responsive layout for phones, tablets, and desktops
- Skeleton loader while mock API data is loading
- Error handling for failed API fetches

---

## Tech Stack

- React 18
- TypeScript
- Tailwind CSS
- Vite
- Mock API using Promises

---

## Folder Structure

```
src/
├── api/
│   └── mockApi.ts          # Mock API functions (fetchCapitalGains, fetchHoldings)
├── components/
│   ├── CapitalGainsCard.tsx # Pre/After harvesting card
│   ├── GainBadge.tsx        # Profit/loss badge display
│   ├── Header.tsx           # Top app header
│   ├── HoldingsTable.tsx    # Holdings list with selection
│   ├── InfoBanner.tsx       # Explanation banner
│   └── Skeleton.tsx         # Loading skeletons
├── hooks/
│   ├── useCapitalGains.ts   # Fetch and manage capital gains state
│   ├── useHarvesting.ts     # Selection and after-harvesting logic
│   └── useHoldings.ts       # Fetch and manage holdings state
├── types/
│   └── index.ts             # Shared TypeScript types
├── utils/
│   └── formatters.ts        # INR formatting helpers
├── App.tsx                  # Main page layout
├── main.tsx                 # App bootstrap
└── index.css                # Global styles and Tailwind base
```

---

## Setup Instructions

### Prerequisites

- Node.js v18+
- npm v9+

### Install and Run

```bash
npm install
npm run dev
```

Open http://localhost:5173.

### Build for Production

```bash
npm run build
```

---

## Deployment

Deploy with Vercel or Netlify.

Example with Vercel:

```bash
npm i -g vercel
vercel --prod
```

---

## Business Logic

### Capital Gains Calculation

```
Net Short-Term = stcg.profits - stcg.losses
Net Long-Term  = ltcg.profits - ltcg.losses
Realised Gains = Net Short-Term + Net Long-Term
```

### After Harvesting Rules

For each selected holding:
- If `stcg > 0`: add value to `stcg.profits`
- If `stcg < 0`: add `|stcg|` to `stcg.losses`
- If `ltcg > 0`: add value to `ltcg.profits`
- If `ltcg < 0`: add `|ltcg|` to `ltcg.losses`

### Savings Message

Displayed only when after-harvesting realised gains are lower than pre-harvesting realised gains.

---

## Mock APIs

Mock data is served from `src/api/mockApi.ts` with promise-based delays:

- `fetchCapitalGains()` - 900ms delay
- `fetchHoldings()` - 1200ms delay

---

## Assumptions

1. Selected holdings are treated as full position liquidation.
2. Savings shown are based on reduced realised gains.
3. A flat 30% tax estimate is used for projected savings.
4. The app uses mocked API responses for the assignment.

---

## Author

Built by Adarsh for the KoinX Frontend Intern Assignment.
