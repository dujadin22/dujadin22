## BlockTrade Pro Demo Website

A modern, responsive frontend concept for a blockchain crypto platform where users can buy, sell, and trade multiple crypto coins.

### What's included
- Clickable navigation menu with dedicated pages:
  - `markets.html`
  - `features.html`
  - `trading.html`
  - `security.html`
- Clickable onboarding actions:
  - "Get Started" button links to `register.html`
  - "Register" button links to `register.html`
- Demo live-market table for popular coins
- Professional feature cards (security, charting, portfolio, order types)
- Suggestions panel for making the product look industry-standard
- Fully responsive layout for mobile and desktop

### Run locally
```bash
python3 -m http.server 8000
```
Then open: `http://localhost:8000`

### Next steps to make this production-ready
- Connect real-time pricing API (e.g., Binance, Coinbase, CoinGecko)
- Add authentication + 2FA + KYC workflow
- Integrate wallet/deposit/withdraw systems
- Build real trading engine backend and database
- Add legal pages (terms, risk disclosures, privacy policy)
