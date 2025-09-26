"use client";

import { useState, useEffect } from "react";
import {
  Shield,
  Database,
  Zap,
  Users,
  Lock,
  Heart,
  ArrowRight,
  Github,
  ExternalLink,
} from "lucide-react";
import WalletConnect from "@/components/auth/WalletConnect";

export default function Home() {
  const [user, setUser] = useState(null);

  const features = [
    {
      icon: <Shield className="w-6 h-6" />,
      title: "End-to-End Encryption",
      description:
        "Your medical data is encrypted using military-grade AES and NaCl cryptography",
    },
    {
      icon: <Database className="w-6 h-6" />,
      title: "Decentralized Storage",
      description:
        "Records stored on IPFS/Arweave with Flow blockchain for access control",
    },
    {
      icon: <Zap className="w-6 h-6" />,
      title: "AI-Powered Insights",
      description:
        "Privacy-preserving AI analysis with explainable health recommendations",
    },
    {
      icon: <Users className="w-6 h-6" />,
      title: "Selective Sharing",
      description:
        "Grant granular access to doctors while keeping full control of your data",
    },
    {
      icon: <Lock className="w-6 h-6" />,
      title: "Zero-Knowledge Proofs",
      description:
        "Prove health facts without revealing sensitive personal information",
    },
    {
      icon: <Heart className="w-6 h-6" />,
      title: "Emergency Access",
      description:
        "Pre-authorized emergency contacts can access critical health info when needed",
    },
  ];

  const stats = [
    { number: "100%", label: "Data Ownership" },
    { number: "256-bit", label: "AES Encryption" },
    { number: "0", label: "Data Breaches" },
    { number: "∞", label: "Privacy Level" },
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-green-50">
      {/* Header */}
      <header className="container mx-auto px-6 py-6">
        <nav className="flex items-center justify-between">
          <div className="flex items-center space-x-3">
            <div className="w-10 h-10 bg-gradient-to-br from-blue-600 to-green-600 rounded-lg flex items-center justify-center">
              <Heart className="w-6 h-6 text-white" />
            </div>
            <div>
              <h1 className="text-xl font-bold text-gray-900">MedVault</h1>
              <p className="text-xs text-gray-600">Privacy-First Healthcare</p>
            </div>
          </div>
          <div className="flex items-center space-x-4">
            <a
              href="https://github.com/AmrendraTheCoder"
              className="text-gray-600 hover:text-gray-900 transition-colors"
              target="_blank"
              rel="noopener noreferrer"
            >
              <Github className="w-5 h-5" />
            </a>
            <div className="px-3 py-1 bg-blue-100 text-blue-800 text-xs font-medium rounded-full">
              ETHGlobal Delhi
            </div>
          </div>
        </nav>
      </header>

      {/* Hero Section */}
      <section className="container mx-auto px-6 py-16 text-center">
        <div className="max-w-4xl mx-auto">
          <h1 className="text-5xl md:text-6xl font-bold text-gray-900 mb-6">
            Own Your
            <span className="bg-gradient-to-r from-blue-600 to-green-600 bg-clip-text text-transparent">
              {" "}
              Medical Records
            </span>
          </h1>
          <p className="text-xl text-gray-600 mb-8 max-w-2xl mx-auto">
            Secure, private, and decentralized healthcare data management
            powered by Flow blockchain. Take control of your health data with
            military-grade encryption.
          </p>

          {/* Wallet Connection */}
          <div className="max-w-md mx-auto mb-8">
            <WalletConnect
              onConnect={setUser}
              onDisconnect={() => setUser(null)}
            />
          </div>

          {/* CTA Buttons */}
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <button className="px-8 py-4 bg-gradient-to-r from-blue-600 to-blue-700 text-white font-semibold rounded-lg hover:from-blue-700 hover:to-blue-800 transition-all duration-200 flex items-center justify-center space-x-2 shadow-lg">
              <span>Launch App</span>
              <ArrowRight className="w-5 h-5" />
            </button>
            <button className="px-8 py-4 border-2 border-gray-300 text-gray-700 font-semibold rounded-lg hover:border-gray-400 hover:bg-gray-50 transition-all duration-200 flex items-center justify-center space-x-2">
              <span>View Demo</span>
              <ExternalLink className="w-5 h-5" />
            </button>
          </div>

          {/* Stats */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6 mt-16 max-w-2xl mx-auto">
            {stats.map((stat, index) => (
              <div key={index} className="text-center">
                <div className="text-3xl font-bold text-blue-600 mb-1">
                  {stat.number}
                </div>
                <div className="text-sm text-gray-600">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="bg-white py-20">
        <div className="container mx-auto px-6">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-gray-900 mb-4">
              Built for Privacy & Security
            </h2>
            <p className="text-xl text-gray-600 max-w-2xl mx-auto">
              Every feature designed with patient privacy and data ownership as
              the foundation
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {features.map((feature, index) => (
              <div
                key={index}
                className="p-6 rounded-xl border border-gray-200 hover:border-blue-300 hover:shadow-lg transition-all duration-200"
              >
                <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center text-blue-600 mb-4">
                  {feature.icon}
                </div>
                <h3 className="text-xl font-semibold text-gray-900 mb-2">
                  {feature.title}
                </h3>
                <p className="text-gray-600">{feature.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Tech Stack Section */}
      <section className="bg-gray-50 py-20">
        <div className="container mx-auto px-6 text-center">
          <h2 className="text-4xl font-bold text-gray-900 mb-4">
            Powered by Cutting-Edge Tech
          </h2>
          <p className="text-xl text-gray-600 mb-12 max-w-2xl mx-auto">
            Built on Flow blockchain with modern Web3 and privacy technologies
          </p>

          <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-6 gap-8 items-center">
            {[
              { name: "Flow", color: "text-green-600" },
              { name: "Privy", color: "text-purple-600" },
              { name: "Next.js", color: "text-black" },
              { name: "TypeScript", color: "text-blue-600" },
              { name: "IPFS", color: "text-orange-600" },
              { name: "Arweave", color: "text-gray-800" },
            ].map((tech, index) => (
              <div key={index} className="flex flex-col items-center">
                <div
                  className={`w-16 h-16 rounded-lg bg-gray-200 flex items-center justify-center mb-3 ${tech.color}`}
                >
                  <div className="w-8 h-8 bg-current rounded opacity-80"></div>
                </div>
                <span className="text-sm font-medium text-gray-700">
                  {tech.name}
                </span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ETHGlobal Section */}
      <section className="bg-gradient-to-r from-blue-600 to-green-600 py-16">
        <div className="container mx-auto px-6 text-center text-white">
          <h2 className="text-3xl font-bold mb-4">Built for ETHGlobal Delhi</h2>
          <p className="text-xl opacity-90 mb-8 max-w-2xl mx-auto">
            Competing in Flow and Privacy tracks with a real-world healthcare
            solution
          </p>

          <div className="flex flex-wrap justify-center gap-4">
            <span className="px-4 py-2 bg-white bg-opacity-20 rounded-full text-sm font-medium">
              🏆 Best Killer App on Flow
            </span>
            <span className="px-4 py-2 bg-white bg-opacity-20 rounded-full text-sm font-medium">
              🔒 Best Privacy Application
            </span>
            <span className="px-4 py-2 bg-white bg-opacity-20 rounded-full text-sm font-medium">
              🆔 Best Self onchain SDK Integration
            </span>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-white border-t border-gray-200 py-12">
        <div className="container mx-auto px-6">
          <div className="flex flex-col md:flex-row justify-between items-center">
            <div className="flex items-center space-x-3 mb-4 md:mb-0">
              <div className="w-8 h-8 bg-gradient-to-br from-blue-600 to-green-600 rounded-lg flex items-center justify-center">
                <Heart className="w-4 h-4 text-white" />
              </div>
              <span className="text-lg font-bold text-gray-900">MedVault</span>
            </div>

            <div className="flex items-center space-x-6 text-sm text-gray-600">
              <span>Built by Amrendra Singh</span>
              <a
                href="https://github.com/AmrendraTheCoder"
                className="hover:text-blue-600 transition-colors flex items-center space-x-1"
                target="_blank"
                rel="noopener noreferrer"
              >
                <Github className="w-4 h-4" />
                <span>GitHub</span>
              </a>
              <span>ETHGlobal Delhi 2025</span>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
