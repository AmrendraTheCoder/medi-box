'use client';

import { useState, useEffect } from 'react';
import * as fcl from '@onflow/fcl';

// Configure FCL for Flow blockchain
fcl.config({
  'accessNode.api': 'https://rest-testnet.onflow.org', // Flow testnet
  'discovery.wallet': 'https://fcl-discovery.onflow.org/testnet/authn',
});

interface WalletConnectProps {
  onConnect: (user: any) => void;
  onDisconnect: () => void;
}

export default function WalletConnect({ onConnect, onDisconnect }: WalletConnectProps) {
  const [user, setUser] = useState<any>(null);
  const [isLoading, setIsLoading] = useState(false);

  useEffect(() => {
    // Subscribe to authentication state changes
    const unsubscribe = fcl.currentUser.subscribe(setUser);
    return () => unsubscribe();
  }, []);

  useEffect(() => {
    if (user?.loggedIn) {
      onConnect(user);
    } else {
      onDisconnect();
    }
  }, [user, onConnect, onDisconnect]);

  const handleLogin = async () => {
    setIsLoading(true);
    try {
      await fcl.authenticate();
    } catch (error) {
      console.error('Authentication error:', error);
    } finally {
      setIsLoading(false);
    }
  };

  const handleLogout = async () => {
    setIsLoading(true);
    try {
      await fcl.unauthenticate();
    } catch (error) {
      console.error('Logout error:', error);
    } finally {
      setIsLoading(false);
    }
  };

  if (user?.loggedIn) {
    return (
      <div className="flex items-center space-x-4 p-4 bg-green-50 rounded-lg border border-green-200">
        <div className="flex-1">
          <p className="text-sm font-medium text-green-900">Connected to Flow</p>
          <p className="text-xs text-green-700 font-mono">{user.addr}</p>
        </div>
        <button
          onClick={handleLogout}
          disabled={isLoading}
          className="px-4 py-2 bg-red-600 text-white rounded-md hover:bg-red-700 disabled:opacity-50 disabled:cursor-not-allowed"
        >
          {isLoading ? 'Disconnecting...' : 'Disconnect'}
        </button>
      </div>
    );
  }

  return (
    <div className="flex flex-col items-center p-6 bg-blue-50 rounded-lg border border-blue-200">
      <h3 className="text-lg font-semibold text-gray-900 mb-2">Connect Your Wallet</h3>
      <p className="text-sm text-gray-600 mb-4 text-center">
        Connect your Flow wallet to access your medical records securely
      </p>
      <button
        onClick={handleLogin}
        disabled={isLoading}
        className="px-6 py-3 bg-blue-600 text-white rounded-md hover:bg-blue-700 disabled:opacity-50 disabled:cursor-not-allowed flex items-center space-x-2"
      >
        {isLoading ? (
          <>
            <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-white"></div>
            <span>Connecting...</span>
          </>
        ) : (
          <span>Connect Wallet</span>
        )}
      </button>
    </div>
  );
}
