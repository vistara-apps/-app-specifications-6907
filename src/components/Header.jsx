import { ConnectButton } from '@rainbow-me/rainbowkit';
import { Trophy, Zap } from 'lucide-react';

export default function Header() {
  return (
    <header className="w-full border-b border-surface-hover bg-bg/80 backdrop-blur-md sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          <div className="flex items-center space-x-4">
            <div className="flex items-center space-x-2">
              <div className="w-8 h-8 bg-gradient-vault rounded-lg flex items-center justify-center">
                <Zap className="w-5 h-5 text-white" />
              </div>
              <div>
                <h1 className="text-xl font-bold bg-gradient-vault bg-clip-text text-transparent">
                  ArcadeVault
                </h1>
                <p className="text-xs text-text-muted">Play. Earn. Prove.</p>
              </div>
            </div>
          </div>
          
          <div className="flex items-center space-x-4">
            <div className="hidden sm:flex items-center space-x-2 text-sm text-text-muted">
              <Trophy className="w-4 h-4" />
              <span>Skill Rating: 450</span>
            </div>
            <ConnectButton />
          </div>
        </div>
      </div>
    </header>
  );
}