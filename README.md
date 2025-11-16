# CorrelateWeb3

A professional crypto asset correlation analysis dApp built on Monad Testnet.

## Features

- **Real-time Asset Search**: Search and select from thousands of crypto assets
- **Correlation Analysis**: Calculate Pearson correlations between selected assets
- **Interactive Visualizations**: 
  - Color-coded correlation matrix
  - Multi-asset price history charts
  - Correlation strength indicators
- **Portfolio Insights**: 
  - Identify best diversification opportunities
  - Detect highly correlated assets
  - Average portfolio correlation metrics
- **Wallet Integration**: Connect with MetaMask, WalletConnect, or Coinbase Wallet
- **Monad Testnet Ready**: Built for Monad's high-performance EVM

## Getting Started

1. Install dependencies:
```bash
npm install
```

2. Run the development server:
```bash
npm run dev
```

3. Open [http://localhost:3000](http://localhost:3000) in your browser

## How to Use

1. **Connect Wallet** (optional): Click "Connect Wallet" to save your analysis sessions
2. **Select Assets**: Search for crypto assets (e.g., Bitcoin, Ethereum, Solana)
3. **Choose Timeframe**: Select analysis period (7 days to 1 year)
4. **Analyze**: Click "Analyze Correlations" to generate insights
5. **Review Results**: 
   - Examine the correlation matrix for asset relationships
   - View price history charts
   - Read portfolio diversification insights

## Technology Stack

- **Next.js 15** with App Router
- **React 19** for UI components
- **Wagmi v2** for wallet connection
- **Viem v2** for blockchain interactions
- **Recharts** for data visualization
- **CoinGecko API** for crypto price data
- **Tailwind CSS** for styling

## Correlation Interpretation

- **Strong Positive (≥0.7)**: Assets move together closely
- **Moderate Positive (0.3-0.7)**: Assets tend to move in the same direction
- **Weak (-0.3 to 0.3)**: Little to no relationship
- **Moderate Negative (-0.7 to -0.3)**: Assets tend to move in opposite directions
- **Strong Negative (≤-0.7)**: Assets move in opposite directions

## Monad Integration

This dApp is configured for Monad Testnet:
- Chain ID: 10143
- RPC: https://testnet.monad.xyz
- Explorer: https://explorer.monad.xyz
- Native Token: MON

## License

MIT
