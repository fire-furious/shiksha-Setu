import { createContext, useContext, useState, useEffect, ReactNode, useCallback } from "react";
import { ethers } from "ethers";
import { toast } from "@/hooks/use-toast";

interface Transaction {
  hash: string;
  from: string;
  to: string;
  value: string;
  timestamp: number;
  type: string;
}

interface Web3ContextType {
  account: string | null;
  balance: string | null;
  eduCoinBalance: string | null;
  transactions: Transaction[];
  isConnecting: boolean;
  connectWallet: () => Promise<void>;
  disconnectWallet: () => void;
  provider: ethers.BrowserProvider | null;
}

const Web3Context = createContext<Web3ContextType | undefined>(undefined);

export const Web3Provider = ({ children }: { children: ReactNode }) => {
  const [account, setAccount] = useState<string | null>(null);
  const [balance, setBalance] = useState<string | null>(null);
  const [eduCoinBalance, setEduCoinBalance] = useState<string | null>(null);
  const [transactions, setTransactions] = useState<Transaction[]>([]);
  const [isConnecting, setIsConnecting] = useState(false);
  const [provider, setProvider] = useState<ethers.BrowserProvider | null>(null);

  const fetchTransactions = useCallback(async (web3Provider: ethers.BrowserProvider, address: string) => {
    try {
      // Set mock transactions for demo (replace with actual blockchain calls)
      setTransactions([
        {
          hash: "0x1234...5678",
          from: "0xabcd...efgh",
          to: address,
          value: "150.0",
          timestamp: Date.now() / 1000 - 3600,
          type: "Received",
        },
        {
          hash: "0x2345...6789",
          from: address,
          to: "0xijkl...mnop",
          value: "50.0",
          timestamp: Date.now() / 1000 - 7200,
          type: "Sent",
        },
        {
          hash: "0x3456...7890",
          from: "0xqrst...uvwx",
          to: address,
          value: "200.0",
          timestamp: Date.now() / 1000 - 86400,
          type: "Received",
        },
      ]);
    } catch (error) {
      console.error("Error fetching transactions:", error);
      setTransactions([]);
    }
  }, []);

  const connectWallet = useCallback(async () => {
    if (typeof window.ethereum === "undefined") {
      toast({
        title: "MetaMask Not Found",
        description: "Please install MetaMask to connect your wallet.",
        variant: "destructive",
      });
      return;
    }

    setIsConnecting(true);
    try {
      const web3Provider = new ethers.BrowserProvider(window.ethereum);
      const accounts = await web3Provider.send("eth_requestAccounts", []);
      
      if (accounts.length > 0) {
        const userAccount = accounts[0];
        setAccount(userAccount);
        setProvider(web3Provider);

        // Get ETH balance
        const ethBalance = await web3Provider.getBalance(userAccount);
        setBalance(ethers.formatEther(ethBalance));

        // Mock EduCoin balance (replace with actual contract call)
        setEduCoinBalance("1250.50");

        // Fetch recent transactions
        await fetchTransactions(web3Provider, userAccount);

        toast({
          title: "Wallet Connected",
          description: `Connected to ${userAccount.slice(0, 6)}...${userAccount.slice(-4)}`,
        });
      }
    } catch (error: any) {
      console.error("Wallet connection error:", error);
      toast({
        title: "Connection Failed",
        description: error.message || "Failed to connect wallet",
        variant: "destructive",
      });
    } finally {
      setIsConnecting(false);
    }
  }, [fetchTransactions]);

  const disconnectWallet = useCallback(() => {
    setAccount(null);
    setBalance(null);
    setEduCoinBalance(null);
    setTransactions([]);
    setProvider(null);
    toast({
      title: "Wallet Disconnected",
      description: "Your wallet has been disconnected.",
    });
  }, []);

  // Handle account changes
  useEffect(() => {
    if (typeof window.ethereum !== "undefined") {
      const handleAccountsChanged = (accounts: string[]) => {
        if (accounts.length === 0) {
          disconnectWallet();
        } else if (accounts[0] !== account) {
          setAccount(accounts[0]);
        }
      };

      const handleChainChanged = () => {
        window.location.reload();
      };

      window.ethereum.on("accountsChanged", handleAccountsChanged);
      window.ethereum.on("chainChanged", handleChainChanged);

      return () => {
        window.ethereum.removeListener("accountsChanged", handleAccountsChanged);
        window.ethereum.removeListener("chainChanged", handleChainChanged);
      };
    }
  }, [account, disconnectWallet]);

  return (
    <Web3Context.Provider
      value={{
        account,
        balance,
        eduCoinBalance,
        transactions,
        isConnecting,
        connectWallet,
        disconnectWallet,
        provider,
      }}
    >
      {children}
    </Web3Context.Provider>
  );
};

export const useWeb3 = () => {
  const context = useContext(Web3Context);
  if (context === undefined) {
    throw new Error("useWeb3 must be used within a Web3Provider");
  }
  return context;
};

declare global {
  interface Window {
    ethereum?: any;
  }
}
