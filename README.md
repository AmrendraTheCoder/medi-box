# MedVault 🏥⚡

A privacy-focused healthcare data management dApp built on Flow blockchain for **ETHGlobal Delhi**.

## 🎯 Overview

MedVault enables patients to securely store, encrypt, and selectively share their medical records using blockchain technology while maintaining complete data ownership and privacy.

## ✨ Key Features

### 🔐 Privacy & Security
- **End-to-end encryption** using AES + NaCl for sensitive medical data
- **Self-sovereign identity** via Flow blockchain & Privy integration
- **Selective disclosure** - share only what's needed with healthcare providers
- **Zero-knowledge proofs** for privacy-preserving medical insights

### 🏥 Medical Data Management
- **Comprehensive record types**: Lab results, prescriptions, imaging, vitals, notes
- **Smart categorization** with tags and access levels
- **Version control** for medical record updates
- **Emergency access** with predefined proxies

### 🔗 Blockchain Integration
- **Flow blockchain** for smart contracts and identity management
- **IPFS/Arweave** for decentralized storage
- **NFT certificates** for verified medical credentials
- **Smart consent management** with granular permissions

### 🤖 AI-Powered Insights
- **Privacy-preserving AI** analysis of health trends
- **Explainable recommendations** with transparent reasoning
- **Predictive health modeling** while keeping data encrypted
- **Clinical trial matching** based on anonymized profiles

## 🛠️ Tech Stack

### Frontend
- **Next.js 15** with TypeScript and Tailwind CSS
- **Lucide Icons** and Headless UI components
- **React Query** for state management

### Blockchain & Web3
- **Flow blockchain** with FCL (Flow Client Library)
- **Privy** for privacy-focused authentication
- **Wagmi & Web3Modal** for wallet connections

### Privacy & Encryption
- **crypto-js** for AES symmetric encryption
- **tweetnacl** for asymmetric encryption and signatures
- **Zero-knowledge proofs** for selective disclosure

### Storage
- **IPFS** for decentralized file storage
- **Arweave** for permanent medical record archival

## 🚀 Getting Started

```bash
# Install dependencies
npm install --legacy-peer-deps

# Start development server
npm run dev

# Build for production
npm run build
```

## 🏗️ Architecture

```
├── src/
│   ├── components/
│   │   ├── auth/          # Wallet connection & authentication
│   │   ├── medical/       # Medical record components
│   │   ├── privacy/       # Encryption & consent management
│   │   └── ui/           # Reusable UI components
│   ├── lib/
│   │   ├── blockchain/    # Flow smart contract interactions
│   │   ├── crypto/       # Encryption utilities
│   │   └── storage/      # IPFS/Arweave integration
│   ├── types/            # TypeScript interfaces
│   └── app/              # Next.js app router pages
```

## 🎯 ETHGlobal Delhi Tracks

This project is designed for:
- **🏆 Best Killer App on Flow** - Deep Flow blockchain integration
- **🔒 Best Applications on General Privacy** - Advanced privacy features
- **🆔 Best Self onchain SDK Integration** - Identity and selective disclosure

## 🔮 Future Roadmap

- [ ] **Wearable Integration** - Connect smartwatches and health monitors
- [ ] **Federated Learning** - Train AI models without exposing data
- [ ] **Cross-chain Bridge** - Multi-blockchain medical records
- [ ] **Doctor Dashboard** - Healthcare provider interface
- [ ] **Mobile App** - React Native companion app

## 👥 Team

Built for ETHGlobal Delhi 2025

## 📄 License

MIT License - see LICENSE file for details

---

**⚡ Built with privacy, powered by Flow blockchain** ⚡