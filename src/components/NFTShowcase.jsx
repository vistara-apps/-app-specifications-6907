import { useState } from 'react';
import { Award, Star, Sparkles } from 'lucide-react';
import { usePaymentContext } from '../hooks/usePaymentContext';

export default function NFTShowcase() {
  const [achievements, setAchievements] = useState([
    {
      id: 1,
      name: 'Bronze Scorer',
      tier: 'bronze',
      description: 'Reach 1,000 points',
      requirement: 1000,
      unlocked: true,
      minted: false,
      image: '🥉'
    },
    {
      id: 2,
      name: 'Silver Streak',
      tier: 'silver',
      description: 'Reach 10,000 points',
      requirement: 10000,
      unlocked: false,
      minted: false,
      image: '🥈'
    },
    {
      id: 3,
      name: 'Gold Master',
      tier: 'gold',
      description: 'Reach 50,000 points',
      requirement: 50000,
      unlocked: false,
      minted: false,
      image: '🥇'
    },
    {
      id: 4,
      name: 'Platinum Legend',
      tier: 'platinum',
      description: 'Reach 100,000 points',
      requirement: 100000,
      unlocked: false,
      minted: false,
      image: '💎'
    },
    {
      id: 5,
      name: 'Diamond Elite',
      tier: 'diamond',
      description: 'Reach 500,000 points',
      requirement: 500000,
      unlocked: false,
      minted: false,
      image: '👑'
    }
  ]);

  const { createSession } = usePaymentContext();

  const getTierColor = (tier) => {
    switch (tier) {
      case 'bronze': return 'from-amber-600 to-amber-800';
      case 'silver': return 'from-gray-400 to-gray-600';
      case 'gold': return 'from-yellow-400 to-yellow-600';
      case 'platinum': return 'from-cyan-400 to-cyan-600';
      case 'diamond': return 'from-purple-400 to-pink-600';
      default: return 'from-gray-400 to-gray-600';
    }
  };

  const getTierGlow = (tier) => {
    switch (tier) {
      case 'bronze': return 'shadow-[0_0_30px_rgba(217,119,6,0.5)]';
      case 'silver': return 'shadow-[0_0_30px_rgba(156,163,175,0.5)]';
      case 'gold': return 'shadow-[0_0_30px_rgba(250,204,21,0.5)]';
      case 'platinum': return 'shadow-[0_0_30px_rgba(34,211,238,0.5)]';
      case 'diamond': return 'shadow-[0_0_30px_rgba(168,85,247,0.5)]';
      default: return '';
    }
  };

  const mintNFT = async (achievement) => {
    try {
      await createSession('$0.002');
      setAchievements(prev => prev.map(a => 
        a.id === achievement.id ? { ...a, minted: true } : a
      ));
    } catch (error) {
      console.error('Minting failed:', error);
    }
  };

  return (
    <div className="w-full max-w-6xl mx-auto">
      <div className="text-center mb-8">
        <h2 className="text-3xl font-bold bg-gradient-vault bg-clip-text text-transparent mb-2">
          Achievement NFTs
        </h2>
        <p className="text-text-muted">
          Turn your gaming milestones into tradeable proof of skill
        </p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {achievements.map((achievement) => (
          <div
            key={achievement.id}
            className={`nft-card relative overflow-hidden ${
              achievement.unlocked ? getTierGlow(achievement.tier) : ''
            }`}
          >
            {/* Background gradient */}
            <div className={`absolute inset-0 bg-gradient-to-br ${getTierColor(achievement.tier)} opacity-10`} />
            
            <div className="relative z-10">
              {/* NFT Image */}
              <div className="text-center mb-4">
                <div className={`w-20 h-20 mx-auto rounded-full bg-gradient-to-br ${getTierColor(achievement.tier)} flex items-center justify-center text-3xl mb-3`}>
                  {achievement.image}
                </div>
                <h3 className="text-xl font-bold mb-1">{achievement.name}</h3>
                <p className="text-sm text-text-muted">{achievement.description}</p>
              </div>

              {/* Progress */}
              <div className="mb-4">
                <div className="flex justify-between text-sm mb-2">
                  <span>Progress</span>
                  <span className="text-text-muted">
                    {Math.min(localStorage.getItem('arcadeVault_highScore') || 0, achievement.requirement)} / {achievement.requirement}
                  </span>
                </div>
                <div className="w-full bg-surface-hover rounded-full h-2">
                  <div 
                    className={`h-2 rounded-full bg-gradient-to-r ${getTierColor(achievement.tier)}`}
                    style={{
                      width: `${Math.min((localStorage.getItem('arcadeVault_highScore') || 0) / achievement.requirement * 100, 100)}%`
                    }}
                  />
                </div>
              </div>

              {/* Status & Actions */}
              <div className="flex items-center justify-between">
                <div className="flex items-center">
                  {achievement.minted ? (
                    <div className="flex items-center text-success">
                      <Sparkles className="w-4 h-4 mr-1" />
                      <span className="text-sm">Minted</span>
                    </div>
                  ) : achievement.unlocked ? (
                    <div className="flex items-center text-warning">
                      <Star className="w-4 h-4 mr-1" />
                      <span className="text-sm">Ready to Mint</span>
                    </div>
                  ) : (
                    <div className="flex items-center text-text-muted">
                      <Award className="w-4 h-4 mr-1" />
                      <span className="text-sm">Locked</span>
                    </div>
                  )}
                </div>

                {achievement.unlocked && !achievement.minted && (
                  <button
                    onClick={() => mintNFT(achievement)}
                    className="btn-primary text-sm px-4 py-2"
                  >
                    Mint 0.002 ETH
                  </button>
                )}
              </div>

              {/* Tier Badge */}
              <div className="absolute top-3 right-3">
                <div className={`px-2 py-1 rounded-full text-xs font-semibold bg-gradient-to-r ${getTierColor(achievement.tier)} text-white`}>
                  {achievement.tier.toUpperCase()}
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Skill Rating */}
      <div className="mt-8 p-6 bg-surface rounded-lg border border-surface-hover">
        <div className="text-center">
          <h3 className="text-xl font-bold mb-2">Skill Graph Reputation</h3>
          <p className="text-text-muted mb-4">Your on-chain gaming credibility</p>
          
          <div className="grid grid-cols-1 sm:grid-cols-4 gap-4">
            <div className="text-center">
              <div className="text-2xl font-bold text-accent">450</div>
              <div className="text-sm text-text-muted">Overall Rating</div>
            </div>
            <div className="text-center">
              <div className="text-2xl font-bold text-success">85%</div>
              <div className="text-sm text-text-muted">Consistency</div>
            </div>
            <div className="text-center">
              <div className="text-2xl font-bold text-warning">#127</div>
              <div className="text-sm text-text-muted">Tournament Rank</div>
            </div>
            <div className="text-center">
              <div className="text-2xl font-bold text-primary">24</div>
              <div className="text-sm text-text-muted">Challenges Won</div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}