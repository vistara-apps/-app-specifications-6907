import { useState, useEffect } from 'react';
import { Trophy, Medal, Crown, Users, Sword } from 'lucide-react';

export default function Leaderboard() {
  const [leaderboardData, setLeaderboardData] = useState([
    { rank: 1, username: "CryptoNinja", score: 245780, fid: "12345", verified: true },
    { rank: 2, username: "BlockMaster", score: 198450, fid: "23456", verified: true },
    { rank: 3, username: "ChainGamer", score: 167890, fid: "34567", verified: false },
    { rank: 4, username: "VaultLegend", score: 145230, fid: "45678", verified: true },
    { rank: 5, username: "ArcadeKing", score: 134560, fid: "56789", verified: false },
    { rank: 6, username: "ReflexPro", score: 128940, fid: "67890", verified: true },
    { rank: 7, username: "SkillMaster", score: 119870, fid: "78901", verified: false },
    { rank: 8, username: "GameLord", score: 108750, fid: "89012", verified: true },
    { rank: 9, username: "FlowState", score: 98760, fid: "90123", verified: false },
    { rank: 10, username: "ZenGamer", score: 87650, fid: "01234", verified: true }
  ]);

  const [currentUserRank] = useState(127);
  const [currentUserScore] = useState(45890);

  const getRankIcon = (rank) => {
    switch (rank) {
      case 1: return <Crown className="w-6 h-6 text-yellow-400" />;
      case 2: return <Medal className="w-6 h-6 text-gray-400" />;
      case 3: return <Medal className="w-6 h-6 text-amber-600" />;
      default: return <Trophy className="w-5 h-5 text-text-muted" />;
    }
  };

  const getRankStyle = (rank) => {
    switch (rank) {
      case 1: return "bg-gradient-to-r from-yellow-400/20 to-yellow-600/20 border-yellow-400/50";
      case 2: return "bg-gradient-to-r from-gray-400/20 to-gray-600/20 border-gray-400/50";
      case 3: return "bg-gradient-to-r from-amber-600/20 to-amber-800/20 border-amber-600/50";
      default: return "bg-surface border-surface-hover";
    }
  };

  const sendChallenge = (player) => {
    console.log(`Sending challenge to ${player.username}`);
    // This would integrate with the social challenge system
  };

  return (
    <div className="w-full max-w-4xl mx-auto">
      <div className="text-center mb-8">
        <h2 className="text-3xl font-bold bg-gradient-vault bg-clip-text text-transparent mb-2">
          Global Leaderboard
        </h2>
        <p className="text-text-muted">
          Compete with players across the ecosystem
        </p>
      </div>

      {/* Tournament Banner */}
      <div className="bg-gradient-vault rounded-lg p-6 mb-6 text-center">
        <div className="flex items-center justify-center mb-2">
          <Trophy className="w-6 h-6 mr-2" />
          <h3 className="text-xl font-bold">Lightning Tournament Active</h3>
        </div>
        <p className="text-sm opacity-90 mb-4">
          Prize Pool: 2.5 ETH • Ends in: 23h 45m • Entry: 0.01 ETH
        </p>
        <button className="btn-secondary bg-white/20 hover:bg-white/30 border-white/30">
          Join Tournament
        </button>
      </div>

      {/* Current User Position */}
      <div className="bg-surface rounded-lg p-4 mb-6 border border-primary/50">
        <div className="flex items-center justify-between">
          <div className="flex items-center">
            <div className="w-10 h-10 bg-primary rounded-full flex items-center justify-center mr-3">
              <Users className="w-5 h-5" />
            </div>
            <div>
              <div className="font-semibold">Your Position</div>
              <div className="text-sm text-text-muted">Rank #{currentUserRank}</div>
            </div>
          </div>
          <div className="text-right">
            <div className="text-xl font-bold">{currentUserScore.toLocaleString()}</div>
            <div className="text-sm text-text-muted">Best Score</div>
          </div>
        </div>
      </div>

      {/* Top 10 Leaderboard */}
      <div className="space-y-3">
        {leaderboardData.map((player) => (
          <div
            key={player.fid}
            className={`leaderboard-row ${getRankStyle(player.rank)}`}
          >
            <div className="flex items-center flex-1">
              <div className="w-12 text-center mr-4">
                {getRankIcon(player.rank)}
              </div>
              
              <div className="flex-1">
                <div className="flex items-center">
                  <span className="font-semibold mr-2">{player.username}</span>
                  {player.verified && (
                    <div className="w-4 h-4 bg-accent rounded-full flex items-center justify-center">
                      <span className="text-xs">✓</span>
                    </div>
                  )}
                </div>
                <div className="text-sm text-text-muted">FID: {player.fid}</div>
              </div>
              
              <div className="text-right mr-4">
                <div className="text-lg font-bold">{player.score.toLocaleString()}</div>
                <div className="text-sm text-text-muted">points</div>
              </div>
              
              <button
                onClick={() => sendChallenge(player)}
                className="btn-secondary text-sm px-3 py-2 flex items-center"
              >
                <Sword className="w-4 h-4 mr-1" />
                Challenge
              </button>
            </div>
          </div>
        ))}
      </div>

      {/* Weekly Stats */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mt-8">
        <div className="bg-surface rounded-lg p-4 text-center">
          <div className="text-2xl font-bold text-accent mb-1">1,247</div>
          <div className="text-sm text-text-muted">Active Players</div>
        </div>
        
        <div className="bg-surface rounded-lg p-4 text-center">
          <div className="text-2xl font-bold text-warning mb-1">8.7 ETH</div>
          <div className="text-sm text-text-muted">Total Prizes</div>
        </div>
        
        <div className="bg-surface rounded-lg p-4 text-center">
          <div className="text-2xl font-bold text-success mb-1">156</div>
          <div className="text-sm text-text-muted">Challenges Sent</div>
        </div>
      </div>

      {/* Season Progress */}
      <div className="mt-8 p-6 bg-surface rounded-lg border border-surface-hover">
        <div className="flex items-center justify-between mb-4">
          <h3 className="text-xl font-bold">Season 3 Progress</h3>
          <span className="text-sm text-text-muted">12 days remaining</span>
        </div>
        
        <div className="mb-4">
          <div className="flex justify-between text-sm mb-2">
            <span>Progress to Platinum</span>
            <span>67,890 / 100,000 XP</span>
          </div>
          <div className="w-full bg-surface-hover rounded-full h-3">
            <div 
              className="h-3 rounded-full bg-gradient-to-r from-accent to-primary"
              style={{ width: '67.89%' }}
            />
          </div>
        </div>
        
        <div className="text-center">
          <button className="btn-primary">
            Upgrade Season Pass - 0.05 ETH
          </button>
        </div>
      </div>
    </div>
  );
}