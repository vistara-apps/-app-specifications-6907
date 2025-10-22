import { useState } from 'react';
import { Play, Trophy, Award, Sword, Home } from 'lucide-react';
import Header from './components/Header';
import GameCanvas from './components/GameCanvas';
import NFTShowcase from './components/NFTShowcase';
import Leaderboard from './components/Leaderboard';
import Challenges from './components/Challenges';

export default function App() {
  const [activeTab, setActiveTab] = useState('game');

  const renderActiveTab = () => {
    switch (activeTab) {
      case 'game':
        return <GameCanvas />;
      case 'nfts':
        return <NFTShowcase />;
      case 'leaderboard':
        return <Leaderboard />;
      case 'challenges':
        return <Challenges />;
      default:
        return <GameCanvas />;
    }
  };

  return (
    <div className="min-h-screen bg-bg">
      <Header />
      
      {/* Main Content */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {renderActiveTab()}
      </main>

      {/* Bottom Navigation */}
      <nav className="fixed bottom-0 left-0 right-0 bg-surface border-t border-surface-hover">
        <div className="max-w-md mx-auto px-4">
          <div className="flex items-center justify-around py-2">
            {[
              { key: 'game', icon: Play, label: 'Play' },
              { key: 'nfts', icon: Award, label: 'NFTs' },
              { key: 'leaderboard', icon: Trophy, label: 'Ranks' },
              { key: 'challenges', icon: Sword, label: 'Challenges' }
            ].map(tab => (
              <button
                key={tab.key}
                onClick={() => setActiveTab(tab.key)}
                className={`flex flex-col items-center py-2 px-3 rounded-lg transition-all duration-200 ${
                  activeTab === tab.key
                    ? 'text-primary bg-primary/10'
                    : 'text-text-muted hover:text-text hover:bg-surface-hover'
                }`}
              >
                <tab.icon className="w-6 h-6 mb-1" />
                <span className="text-xs font-medium">{tab.label}</span>
                {activeTab === tab.key && (
                  <div className="w-1 h-1 bg-primary rounded-full mt-1" />
                )}
              </button>
            ))}
          </div>
        </div>
      </nav>

      {/* Padding for bottom nav */}
      <div className="h-20" />

      {/* Floating Play Button */}
      {activeTab !== 'game' && (
        <button
          onClick={() => setActiveTab('game')}
          className="fixed bottom-24 right-6 w-14 h-14 bg-gradient-vault rounded-full flex items-center justify-center shadow-glow hover:scale-110 transition-transform duration-300 z-50"
        >
          <Play className="w-6 h-6 text-white" />
        </button>
      )}
    </div>
  );
}