import { Button } from "@/components/ui/button";
import { Wallet, Menu, X, Coins } from "lucide-react";
import { useState } from "react";
import { useWeb3 } from "@/contexts/Web3Context";
import { WalletModal } from "./WalletModal";

export const Navbar = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isWalletModalOpen, setIsWalletModalOpen] = useState(false);
  const { account, connectWallet, isConnecting } = useWeb3();

  const handleWalletClick = () => {
    if (account) {
      setIsWalletModalOpen(true);
    } else {
      connectWallet();
    }
  };

  const formatAddress = (address: string) => {
    return `${address.slice(0, 6)}...${address.slice(-4)}`;
  };

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 bg-background/80 backdrop-blur-lg border-b border-border/50">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <div className="flex items-center gap-2">
            <div className="w-10 h-10 rounded-xl bg-gradient-primary flex items-center justify-center shadow-glow">
              <Coins className="w-6 h-6 text-white" />
            </div>
            <div>
              <div className="text-lg font-bold text-foreground">Shiksha-Setu</div>
              <div className="text-xs text-muted-foreground">EduCoin Protocol</div>
            </div>
          </div>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center gap-8">
            <a href="#features" className="text-foreground hover:text-primary transition-colors font-medium">
              Features
            </a>
            <a href="#how-it-works" className="text-foreground hover:text-primary transition-colors font-medium">
              How It Works
            </a>
            <a href="#dashboard" className="text-foreground hover:text-primary transition-colors font-medium">
              Dashboard
            </a>
            <a href="#docs" className="text-foreground hover:text-primary transition-colors font-medium">
              Docs
            </a>
          </div>

          {/* Desktop CTA */}
          <div className="hidden md:flex items-center gap-4">
            <Button variant="outline" className="border-2">
              Sign In
            </Button>
            <Button 
              className="bg-gradient-primary hover:shadow-glow transition-all duration-300"
              onClick={handleWalletClick}
              disabled={isConnecting}
            >
              <Wallet className="w-4 h-4 mr-2" />
              {isConnecting ? "Connecting..." : account ? formatAddress(account) : "Connect Wallet"}
            </Button>
          </div>

          {/* Mobile menu button */}
          <button
            onClick={() => setIsMenuOpen(!isMenuOpen)}
            className="md:hidden p-2 rounded-lg hover:bg-muted transition-colors"
          >
            {isMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>

        {/* Mobile menu */}
        {isMenuOpen && (
          <div className="md:hidden py-4 space-y-4 animate-fade-in">
            <a
              href="#features"
              className="block px-4 py-2 text-foreground hover:bg-muted rounded-lg transition-colors"
            >
              Features
            </a>
            <a
              href="#how-it-works"
              className="block px-4 py-2 text-foreground hover:bg-muted rounded-lg transition-colors"
            >
              How It Works
            </a>
            <a
              href="#dashboard"
              className="block px-4 py-2 text-foreground hover:bg-muted rounded-lg transition-colors"
            >
              Dashboard
            </a>
            <a
              href="#docs"
              className="block px-4 py-2 text-foreground hover:bg-muted rounded-lg transition-colors"
            >
              Docs
            </a>
            <div className="pt-4 space-y-2">
              <Button variant="outline" className="w-full border-2">
                Sign In
              </Button>
              <Button 
                className="w-full bg-gradient-primary"
                onClick={handleWalletClick}
                disabled={isConnecting}
              >
                <Wallet className="w-4 h-4 mr-2" />
                {isConnecting ? "Connecting..." : account ? formatAddress(account) : "Connect Wallet"}
              </Button>
            </div>
          </div>
        )}
      </div>

      <WalletModal open={isWalletModalOpen} onOpenChange={setIsWalletModalOpen} />
    </nav>
  );
};
