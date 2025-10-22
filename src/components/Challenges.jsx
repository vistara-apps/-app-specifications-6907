import { useState } from 'react';
import { Sword, Clock, Trophy, Users, Zap } from 'lucide-react';
import { usePaymentContext } from '../hooks/usePaymentContext';

export default function Challenges() {
  const [activeTab, setActiveTab] = useState('incoming');
  const [challenges, setChallenges] = useState({
    incoming: [
      {
        id: 1,
        challenger: "CryptoNinja",
        challengerFid: "12345",
        stake: "0.005 ETH",
        message: "Think you can beat my 245K score?",
        expiresAt: new Date(Date.now() + 24 * 60 * 60 * 1000),
        targetScore: 245780
      },
      {
        id: 2,
        challenger: "BlockMaster",
        challengerFid: "23456",
        stake: "Bragging Rights",
        message: "Quick reflexes challenge - no stakes!",
        expiresAt: new Date(Date.now() + 12 * 60 * 60 * 1000),
        targetScore: 198450
      }
    ],
    sent: [
      {
        id: 3,
        challenged: "ArcadeKing",
        challengedFid: "56789",
        stake: "0.003 ETH",
        message: "Beat my weekend high score!",
        status: "pending",
        myScore: 134560,
        expiresAt: new Date(Date.now() + 18 * 60 * 60 * 1000)
      }
    ],
    completed: [
      {
        id: 4,
        opponent: "ReflexPro",
        opponentFid: "67890",
        stake: "0.002 ETH",
        myScore: 145230,
        opponentScore: 128940,
        result: "won",
        completedAt: new Date(Date.now() - 2 * 24 * 60 * 60 * 1000)
      },
      {
        id: 5,
        opponent: "GameLord",
        opponentFid: "89012",
        stake: "Bragging Rights",
        myScore: 98760,
        opponentScore: 108750,
        result: "lost",
        completedAt: new Date(Date.now() - 5 * 24 * 60 * 60 * 1000)
      }
    ]
  });

  const { createSession } = usePaymentContext();

  const acceptChallenge = async (challenge) => {
    if (challenge.stake !== "Bragging Rights") {
      try {
        await createSession(challenge.stake.replace(' ETH', ''));
      } catch (error) {
        console.error('Payment failed:', error);
        return;
      }
    }
    
    // Remove from incoming and redirect to game
    setChallenges(prev => ({
      ...prev,
      incoming: prev.incoming.filter(c => c.id !== challenge.id)
    }));
    
    console.log(`Accepted challenge from ${challenge.challenger}`);
    // This would redirect to the game with challenge parameters
  };

  const declineChallenge = (challengeId) => {
    setChallenges(prev => ({
      ...prev,
      incoming: prev.incoming.filter(c => c.id !== challengeId)
    }));
  };

  const sendNewChallenge = (username, stake) => {
    const newChallenge = {
      id: Date.now(),
      challenged: username,
      challengedFid: "new123",
      stake: stake,
      message: "Let's see what you've got!",
      status: "pending",
      myScore: 0,
      expiresAt: new Date(Date.now() + 24 * 60 * 60 * 1000)
    };
    
    setChallenges(prev => ({
      ...prev,
      sent: [...prev.sent, newChallenge]
    }));
  };

  const formatTimeRemaining = (expiresAt) => {
    const now = new Date();
    const diff = expiresAt - now;
    const hours = Math.floor(diff / (1000 * 60 * 60));
    const minutes = Math.floor((diff % (1000 * 60 * 60)) / (1000 * 60));
    
    if (hours > 0) {
      return `${hours}h ${minutes}m`;
    }
    return `${minutes}m`;
  };

  return (
    <div className="w-full max-w-4xl mx-auto">
      <div className="text-center mb-8">
        <h2 className="text-3xl font-bold bg-gradient-vault bg-clip-text text-transparent mb-2">
          Social Challenges
        </h2>
        <p className="text-text-muted">
          Challenge friends and prove your skills
        </p>
      </div>

      {/* Quick Challenge */}
      <div className="bg-gradient-vault rounded-lg p-6 mb-6">
        <h3 className="text-xl font-bold mb-4 flex items-center">
          <Zap className="w-6 h-6 mr-2" />
          Quick Challenge
        </h3>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div>
            <input
              type="text"
              placeholder="Enter username or FID"
              className="w-full bg-white/10 border border-white/20 rounded-lg px-4 py-3 text-white placeholder-white/60"
            />
          </div>
          <div className="flex gap-2">
            <button
              onClick={() => sendNewChallenge("RandomPlayer", "Bragging Rights")}
              className="btn-secondary bg-white/20 hover:bg-white/30 border-white/30 flex-1"
            >
              Free
            </button>
            <button
              onClick={() => sendNewChallenge("RandomPlayer", "0.005 ETH")}
              className="btn-secondary bg-white/20 hover:bg-white/30 border-white/30 flex-1"
            >
              0.005 ETH
            </button>
          </div>
        </div>
      </div>

      {/* Challenge Tabs */}
      <div className="flex border-b border-surface-hover mb-6">
        {[
          { key: 'incoming', label: 'Incoming', count: challenges.incoming.length },
          { key: 'sent', label: 'Sent', count: challenges.sent.length },
          { key: 'completed', label: 'Completed', count: challenges.completed.length }
        ].map(tab => (
          <button
            key={tab.key}
            onClick={() => setActiveTab(tab.key)}
            className={`px-6 py-3 font-semibold transition-colors duration-200 border-b-2 ${
              activeTab === tab.key
                ? 'text-primary border-primary'
                : 'text-text-muted border-transparent hover:text-text'
            }`}
          >
            {tab.label} ({tab.count})
          </button>
        ))}
      </div>

      {/* Challenge Lists */}
      <div className="space-y-4">
        {/* Incoming Challenges */}
        {activeTab === 'incoming' && (
          <>
            {challenges.incoming.length === 0 ? (
              <div className="text-center py-12 text-text-muted">
                <Sword className="w-12 h-12 mx-auto mb-4 opacity-50" />
                <p>No incoming challenges</p>
              </div>
            ) : (
              challenges.incoming.map(challenge => (
                <div key={challenge.id} className="bg-surface rounded-lg p-6 border border-surface-hover">
                  <div className="flex items-start justify-between mb-4">
                    <div>
                      <h4 className="text-lg font-semibold flex items-center">
                        <Users className="w-5 h-5 mr-2 text-accent" />
                        {challenge.challenger}
                      </h4>
                      <p className="text-text-muted text-sm">FID: {challenge.challengerFid}</p>
                    </div>
                    <div className="text-right">
                      <div className="text-warning font-semibold">{challenge.stake}</div>
                      <div className="text-sm text-text-muted flex items-center">
                        <Clock className="w-4 h-4 mr-1" />
                        {formatTimeRemaining(challenge.expiresAt)}
                      </div>
                    </div>
                  </div>
                  
                  <div className="mb-4">
                    <p className="text-text-muted italic">"{challenge.message}"</p>
                    <p className="text-sm text-accent mt-2">
                      Target Score: {challenge.targetScore.toLocaleString()}
                    </p>
                  </div>
                  
                  <div className="flex gap-3">
                    <button
                      onClick={() => acceptChallenge(challenge)}
                      className="btn-primary flex-1"
                    >
                      <Sword className="w-4 h-4 mr-2" />
                      Accept Challenge
                    </button>
                    <button
                      onClick={() => declineChallenge(challenge.id)}
                      className="btn-secondary"
                    >
                      Decline
                    </button>
                  </div>
                </div>
              ))
            )}
          </>
        )}

        {/* Sent Challenges */}
        {activeTab === 'sent' && (
          <>
            {challenges.sent.length === 0 ? (
              <div className="text-center py-12 text-text-muted">
                <Sword className="w-12 h-12 mx-auto mb-4 opacity-50" />
                <p>No sent challenges</p>
              </div>
            ) : (
              challenges.sent.map(challenge => (
                <div key={challenge.id} className="bg-surface rounded-lg p-6 border border-surface-hover">
                  <div className="flex items-start justify-between mb-4">
                    <div>
                      <h4 className="text-lg font-semibold flex items-center">
                        <Users className="w-5 h-5 mr-2 text-warning" />
                        {challenge.challenged}
                      </h4>
                      <p className="text-text-muted text-sm">FID: {challenge.challengedFid}</p>
                    </div>
                    <div className="text-right">
                      <div className="text-warning font-semibold">{challenge.stake}</div>
                      <div className="text-sm text-text-muted flex items-center">
                        <Clock className="w-4 h-4 mr-1" />
                        {formatTimeRemaining(challenge.expiresAt)}
                      </div>
                    </div>
                  </div>
                  
                  <div className="mb-4">
                    <p className="text-text-muted italic">"{challenge.message}"</p>
                    <div className="flex items-center justify-between mt-2">
                      <span className="text-sm text-accent">Your Score: {challenge.myScore.toLocaleString()}</span>
                      <span className="text-sm text-warning capitalize">{challenge.status}</span>
                    </div>
                  </div>
                </div>
              ))
            )}
          </>
        )}

        {/* Completed Challenges */}
        {activeTab === 'completed' && (
          <>
            {challenges.completed.length === 0 ? (
              <div className="text-center py-12 text-text-muted">
                <Trophy className="w-12 h-12 mx-auto mb-4 opacity-50" />
                <p>No completed challenges</p>
              </div>
            ) : (
              challenges.completed.map(challenge => (
                <div key={challenge.id} className="bg-surface rounded-lg p-6 border border-surface-hover">
                  <div className="flex items-start justify-between mb-4">
                    <div>
                      <h4 className="text-lg font-semibold flex items-center">
                        <Trophy className={`w-5 h-5 mr-2 ${challenge.result === 'won' ? 'text-success' : 'text-danger'}`} />
                        {challenge.opponent}
                      </h4>
                      <p className="text-text-muted text-sm">FID: {challenge.opponentFid}</p>
                    </div>
                    <div className="text-right">
                      <div className="text-warning font-semibold">{challenge.stake}</div>
                      <div className={`text-sm font-semibold ${challenge.result === 'won' ? 'text-success' : 'text-danger'}`}>
                        {challenge.result === 'won' ? 'Victory' : 'Defeat'}
                      </div>
                    </div>
                  </div>
                  
                  <div className="grid grid-cols-2 gap-4">
                    <div className="text-center p-3 bg-surface-hover rounded-lg">
                      <div className="text-lg font-bold">{challenge.myScore.toLocaleString()}</div>
                      <div className="text-sm text-text-muted">Your Score</div>
                    </div>
                    <div className="text-center p-3 bg-surface-hover rounded-lg">
                      <div className="text-lg font-bold">{challenge.opponentScore.toLocaleString()}</div>
                      <div className="text-sm text-text-muted">Opponent Score</div>
                    </div>
                  </div>
                  
                  <div className="mt-4 text-center">
                    <button
                      onClick={() => sendNewChallenge(challenge.opponent, challenge.stake)}
                      className="btn-secondary text-sm"
                    >
                      Rematch
                    </button>
                  </div>
                </div>
              ))
            )}
          </>
        )}
      </div>

      {/* Challenge Stats */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mt-8">
        <div className="bg-surface rounded-lg p-4 text-center">
          <div className="text-2xl font-bold text-success mb-1">24</div>
          <div className="text-sm text-text-muted">Challenges Won</div>
        </div>
        
        <div className="bg-surface rounded-lg p-4 text-center">
          <div className="text-2xl font-bold text-danger mb-1">18</div>
          <div className="text-sm text-text-muted">Challenges Lost</div>
        </div>
        
        <div className="bg-surface rounded-lg p-4 text-center">
          <div className="text-2xl font-bold text-warning mb-1">0.045 ETH</div>
          <div className="text-sm text-text-muted">Total Winnings</div>
        </div>
      </div>
    </div>
  );
}