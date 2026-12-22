# COMETRA — Simulated Paper-Trading Platform

> **Disclaimer:** This project started as a Zerodha clone built to practise and test full-stack web development skills and was later renamed to **Cometra**. Because not every page or element has been redesigned yet, parts of the UI may still resemble Zerodha. Please do not confuse this application with Zerodha Broking Ltd. or any of its affiliated apps. All accounts, balances, holdings, and orders are simulated using virtual data only — do not enter real brokerage credentials.

---

## Live Deployments (Render)

| Service | Live URL | Type |
| --- | --- | --- |
| **Frontend (Landing & Auth)** | https://zerodha-clone-frontend-pomi.onrender.com | Static Site |
| **Dashboard (Trading Terminal)** | https://zerodha-clone-dashboard-frmp.onrender.com | Static Site |
| **Backend (REST API)** | https://zerodha-clone-backend-ybxd.onrender.com | Web Service |

*(Service URLs retain the original `zerodha-clone-*` Render slugs so existing API calls, redirects, and CORS rules continue to work.)*

---

## Features

- **Landing Site (`frontend/`):** Marketing and informational pages (`home`, `about`, `product`, `pricing`, `support`, `signup`), `LoginPage`, blue (`#387ED1`) **COMETRA** branding, `DemoBanner` disclaimer, and a cleaned `Footer` without regulatory boilerplate or brokerage store links.
- **Trading Terminal (`dashboard/`):** Red-orange themed trading interface featuring `TopBar` (`NIFTY 50`, `SENSEX`), `WatchList` and live symbol search (`SearchBar`, `SearchResultItem`, `SearchItemActions`), `Summary`, `Holdings` (P&L, net change, day change), `Positions`, `Orders`, `Funds`, `OrderWindow` with `OrderContext`, interactive charts (`MarketOverviewChart`, `PositionsChart`, `TradingChart`, `VerticalHoldingsChart`), and a session-scoped `DemoModal` disclaimer.
- **Backend API (`backend/`):** Express + MongoDB (Mongoose) REST API with Passport local login (`session: false`), JWT verification middleware (`AuthMiddleware.js`), virtual wallet operations, buy/sell order execution, persistent watchlists, and an end-of-day settlement job (`jobs/eodSettlement.js`).

---

## Tech Stack

- **Frontend:** React, Vite, Tailwind CSS, Axios, Font Awesome icons
- **Dashboard:** React, Vite, Material UI, Axios
- **Backend:** Node.js, Express, MongoDB Atlas, Mongoose, Passport (local strategy, stateless), JWT (`verifyToken`), `body-parser`, `cors`, `yahoo-finance2`
- **Hosting:** Render (1 Web Service + 2 Static Sites)

---

## Project Structure

```text
Zerodha-Clone/
├── .gitignore
├── README.md
├── backend/
│   ├── .gitignore
│   ├── data/
│   │   └── constants.js
│   ├── index.js
│   ├── jobs/
│   │   └── eodSettlement.js
│   ├── middlewares/
│   │   └── AuthMiddleware.js
│   ├── models/
│   │   ├── HoldingsModel.js
│   │   ├── OrdersModel.js
│   │   ├── PositionsModel.js
│   │   ├── UsersModel.js
│   │   ├── WalletsModel.js
│   │   └── WatchlistModel.js
│   ├── package.json
│   ├── package-lock.json
│   ├── routes/
│   │   ├── authRoutes.js
│   │   ├── orderRoutes.js
│   │   ├── walletRoutes.js
│   │   └── marketRoutes/
│   │       ├── historicalRoutes.js
│   │       ├── marketRoutes.js
│   │       ├── quoteRoutes.js
│   │       ├── searchRoute.js
│   │       └── watchlistRoutes.js
│   └── schemas/
│       ├── HoldingsSchema.js
│       ├── OrdersSchema.js
│       ├── PositionsSchema.js
│       ├── UsersSchema.js
│       ├── WalletsSchema.js
│       └── WatchlistSchema.js
├── dashboard/
│   ├── .gitignore
│   ├── eslint.config.js
│   ├── index.html
│   ├── package.json
│   ├── package-lock.json
│   ├── vite.config.js
│   ├── public/
│   │   └── assets/
│   │       ├── favicon.svg
│   │       ├── logo.svg
│   │       └── UPI.svg
│   └── src/
│       ├── App.jsx
│       ├── axiosInstance.js
│       ├── index.css
│       ├── main.jsx
│       └── components/
│           ├── Apps.jsx
│           ├── Dashboard.jsx
│           ├── DemoModal.jsx
│           ├── Funds.jsx
│           ├── Holdings.jsx
│           ├── Home.jsx
│           ├── MarketOverviewChart.jsx
│           ├── Menu.jsx
│           ├── OrderContext.jsx
│           ├── Orders.jsx
│           ├── OrderWindow.jsx
│           ├── Positions.jsx
│           ├── PositionsChart.jsx
│           ├── SearchBar.jsx
│           ├── SearchItemActions.jsx
│           ├── SearchResultItem.jsx
│           ├── Summary.jsx
│           ├── TopBar.jsx
│           ├── TradingChart.jsx
│           ├── VerticalHoldingsChart.jsx
│           ├── WatchList.jsx
│           ├── WatchListActions.jsx
│           └── WatchListItem.jsx
└── frontend/
    ├── .gitignore
    ├── eslint.config.js
    ├── index.html
    ├── package.json
    ├── package-lock.json
    ├── vite.config.js
    ├── public/
    │   └── assets/
    │       ├── AboutPage/
    │       ├── HomePage/
    │       ├── PricingPage/
    │       ├── ProductsPage/
    │       ├── SignupPage/
    │       ├── favicon.svg
    │       └── logo.svg
    └── src/
        ├── App.jsx
        ├── index.css
        ├── main.jsx
        ├── ScrollToTop.jsx
        └── landing_pages/
            ├── about/
            ├── home/
            ├── pricing/
            ├── product/
            ├── signup/
            ├── support/
            ├── DemoBanner.jsx
            ├── Footer.jsx
            ├── LoginPage.jsx
            ├── Navbar.jsx
            ├── OpenAccount.jsx
            └── SignupButton.jsx
```

---

## API Endpoints

Routes marked **Protected** require a valid JWT checked by `verifyToken` (`backend/middlewares/AuthMiddleware.js`). Routes mounted under `/api` assume the standard sub-router mounts inside `marketRoutes.js` matching `backend/index.js:72`.

### Core, Auth & Portfolio

| Method | Endpoint | Access | Handler File | Purpose |
| --- | --- | --- | --- | --- |
| `GET` | `/health` | Public | `backend/index.js` | Server health check |
| `POST` | `/signup` | Public | `routes/authRoutes.js` | Register a new user account |
| `POST` | `/login` | Public | `routes/authRoutes.js` | Authenticate via Passport local strategy (stateless) |
| `GET` | `/allHoldings` | Protected | `backend/index.js` | Fetch user holdings |
| `GET` | `/allPositions` | Protected | `backend/index.js` | Fetch user positions |
| `GET` | `/allOrders` | Protected | `routes/orderRoutes.js` | Fetch user order history |
| `POST` | `/neworder/buy` | Protected | `routes/orderRoutes.js` | Execute a simulated buy order |
| `POST` | `/neworder/sell` | Protected | `routes/orderRoutes.js` | Execute a simulated sell order |
| `GET` | `/search` | Protected | `routes/marketRoutes/searchRoute.js` | Search stock symbols |

### Virtual Wallet (`/wallet`)

| Method | Endpoint | Access | Handler File | Purpose |
| --- | --- | --- | --- | --- |
| `GET` | `/wallet/` | Protected | `routes/walletRoutes.js` | Fetch virtual wallet balance |
| `POST` | `/wallet/add` | Protected | `routes/walletRoutes.js` | Add virtual funds |
| `POST` | `/wallet/withdraw` | Protected | `routes/walletRoutes.js` | Withdraw virtual funds |

### Market Data & Watchlist (`/api`)

| Method | Endpoint | Access | Handler File | Purpose |
| --- | --- | --- | --- | --- |
| `GET` | `/api/quote/:symbol` | Public | `routes/marketRoutes/quoteRoutes.js` | Fetch quote for a single symbol |
| `POST` | `/api/quotes` | Public | `routes/marketRoutes/quoteRoutes.js` | Fetch quotes for multiple symbols |
| `GET` | `/api/historical/:symbol` | Public | `routes/marketRoutes/historicalRoutes.js` | Fetch historical price data |
| `GET` | `/api/watchlist/` | Protected | `routes/marketRoutes/watchlistRoutes.js` | Fetch user watchlist |
| `POST` | `/api/watchlist/` | Protected | `routes/marketRoutes/watchlistRoutes.js` | Add symbol to watchlist |
| `DELETE` | `/api/watchlist/:symbol` | Protected | `routes/marketRoutes/watchlistRoutes.js` | Remove symbol from watchlist |

---

## Environment Variables

Create local `.env` files (ignored by `.gitignore`) or configure these variables in Render. Double-check exact variable names and local ports against your `backend/index.js` and Vite configs.

### `backend/.env`
```env
MONGO_URL=mongodb+srv://<username>:<password>@<cluster>.mongodb.net/<dbname>
JWT_SECRET=<your_jwt_secret>
FRONTEND_URL=http://localhost:<frontend_port>
DASHBOARD_URL=http://localhost:<dashboard_port>
```

### `frontend/.env`
```env
VITE_API_URL=http://localhost:<backend_port>
VITE_DASHBOARD_URL=http://localhost:<dashboard_port>
```

### `dashboard/.env`
```env
VITE_API_URL=http://localhost:<backend_port>
VITE_FRONTEND_URL=http://localhost:<frontend_port>
```

---

## Local Setup

```bash
# 1. Clone the repository
git clone [https://github.com/Ankitsharma50/Zerodha-Clone.git](https://github.com/Ankitsharma50/Zerodha-Clone.git)
cd Zerodha-Clone

# 2. Start Backend
cd backend
npm install
node index.js

# 3. Start Frontend (new terminal)
cd frontend
npm install
npm run dev

# 4. Start Dashboard (new terminal)
cd dashboard
npm install
npm run dev
```

---

## Render Deployment Settings

| Service | Root Directory | Build Command | Start / Publish |
| --- | --- | --- | --- |
| Backend | `backend/` | `npm install` | Start: `node index.js` |
| Frontend | `frontend/` | `npm install && npm run build` | Publish: `dist` |
| Dashboard | `dashboard/` | `npm install && npm run build` | Publish: `dist` |

---

## Author

- **Ankit Sharma** — [GitHub (@Ankitsharma50)](https://github.com/Ankitsharma50)