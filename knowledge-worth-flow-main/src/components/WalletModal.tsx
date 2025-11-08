import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Separator } from "@/components/ui/separator";
import { useWeb3 } from "@/contexts/Web3Context";
import { Wallet, Copy, ExternalLink, Coins, ArrowUpRight, ArrowDownLeft, LogOut } from "lucide-react";
import { toast } from "@/hooks/use-toast";

interface WalletModalProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
}

export const WalletModal = ({ open, onOpenChange }: WalletModalProps) => {
  const { account, balance, eduCoinBalance, transactions, disconnectWallet } = useWeb3();

  const copyAddress = () => {
    if (account) {
      navigator.clipboard.writeText(account);
      toast({
        title: "Address Copied",
        description: "Wallet address copied to clipboard",
      });
    }
  };

  const formatAddress = (address: string) => {
    return `${address.slice(0, 6)}...${address.slice(-4)}`;
  };

  const formatDate = (timestamp: number) => {
    return new Date(timestamp * 1000).toLocaleDateString("en-US", {
      month: "short",
      day: "numeric",
      hour: "2-digit",
      minute: "2-digit",
    });
  };

  const handleDisconnect = () => {
    disconnectWallet();
    onOpenChange(false);
  };

  if (!account) return null;

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-w-md bg-background/95 backdrop-blur-xl border-border/50">
        <DialogHeader>
          <DialogTitle className="flex items-center gap-2 text-xl">
            <Wallet className="w-5 h-5 text-primary" />
            Your Wallet
          </DialogTitle>
          <DialogDescription>
            Manage your wallet and view transaction history
          </DialogDescription>
        </DialogHeader>

        <div className="space-y-6">
          {/* Wallet Address */}
          <div className="p-4 rounded-lg bg-muted/50 border border-border/30">
            <p className="text-xs text-muted-foreground mb-2">Wallet Address</p>
            <div className="flex items-center justify-between gap-2">
              <p className="font-mono text-sm font-medium">{formatAddress(account)}</p>
              <div className="flex gap-1">
                <Button
                  variant="ghost"
                  size="icon"
                  className="h-8 w-8"
                  onClick={copyAddress}
                >
                  <Copy className="w-4 h-4" />
                </Button>
                <Button
                  variant="ghost"
                  size="icon"
                  className="h-8 w-8"
                  onClick={() => window.open(`https://mumbai.polygonscan.com/address/${account}`, "_blank")}
                >
                  <ExternalLink className="w-4 h-4" />
                </Button>
              </div>
            </div>
          </div>

          {/* Balances */}
          <div className="grid grid-cols-2 gap-3">
            <div className="p-4 rounded-lg bg-gradient-to-br from-primary/10 to-primary/5 border border-primary/20">
              <div className="flex items-center gap-2 mb-2">
                <Coins className="w-4 h-4 text-primary" />
                <p className="text-xs text-muted-foreground">EduCoin Balance</p>
              </div>
              <p className="text-2xl font-bold text-foreground">{eduCoinBalance}</p>
              <p className="text-xs text-muted-foreground mt-1">EDU</p>
            </div>

            <div className="p-4 rounded-lg bg-muted/30 border border-border/30">
              <div className="flex items-center gap-2 mb-2">
                <div className="w-4 h-4 rounded-full bg-gradient-to-br from-purple-500 to-blue-500" />
                <p className="text-xs text-muted-foreground">MATIC Balance</p>
              </div>
              <p className="text-2xl font-bold text-foreground">{parseFloat(balance || "0").toFixed(4)}</p>
              <p className="text-xs text-muted-foreground mt-1">MATIC</p>
            </div>
          </div>

          <Separator />

          {/* Transaction History */}
          <div>
            <h3 className="text-sm font-semibold mb-3 flex items-center gap-2">
              Recent Transactions
            </h3>
            <div className="space-y-2 max-h-48 overflow-y-auto">
              {transactions.length > 0 ? (
                transactions.map((tx, index) => (
                  <div
                    key={index}
                    className="p-3 rounded-lg bg-muted/30 border border-border/20 hover:bg-muted/50 transition-colors"
                  >
                    <div className="flex items-start justify-between gap-2">
                      <div className="flex items-start gap-2 flex-1 min-w-0">
                        <div className={`mt-0.5 p-1.5 rounded-full ${
                          tx.type === "Received" 
                            ? "bg-green-500/20 text-green-500" 
                            : "bg-orange-500/20 text-orange-500"
                        }`}>
                          {tx.type === "Received" ? (
                            <ArrowDownLeft className="w-3 h-3" />
                          ) : (
                            <ArrowUpRight className="w-3 h-3" />
                          )}
                        </div>
                        <div className="flex-1 min-w-0">
                          <p className="text-sm font-medium truncate">
                            {tx.type} {tx.value} ETH
                          </p>
                          <p className="text-xs text-muted-foreground font-mono truncate">
                            {formatAddress(tx.type === "Received" ? tx.from : tx.to)}
                          </p>
                        </div>
                      </div>
                      <p className="text-xs text-muted-foreground whitespace-nowrap">
                        {formatDate(tx.timestamp)}
                      </p>
                    </div>
                  </div>
                ))
              ) : (
                <p className="text-sm text-muted-foreground text-center py-4">
                  No transactions found
                </p>
              )}
            </div>
          </div>

          <Button
            variant="outline"
            className="w-full"
            onClick={handleDisconnect}
          >
            <LogOut className="w-4 h-4 mr-2" />
            Disconnect Wallet
          </Button>
        </div>
      </DialogContent>
    </Dialog>
  );
};
