import { useState, useEffect, useRef, useCallback } from 'react';
import { Play, Pause, RotateCcw, Shield, Clock, Zap } from 'lucide-react';
import { usePaymentContext } from '../hooks/usePaymentContext';

export default function GameCanvas() {
  const canvasRef = useRef(null);
  const animationRef = useRef(null);
  const [gameState, setGameState] = useState('menu'); // menu, playing, paused, gameOver
  const [score, setScore] = useState(0);
  const [highScore, setHighScore] = useState(localStorage.getItem('arcadeVault_highScore') || 0);
  const [combo, setCombo] = useState(0);
  const [lives, setLives] = useState(3);
  const [powerUps, setPowerUps] = useState({
    shield: 0,
    timeSlow: 0,
    scoreBoost: 0
  });
  const [gameSpeed, setGameSpeed] = useState(1);
  const [level, setLevel] = useState(1);
  
  const { createSession } = usePaymentContext();
  
  // Game objects
  const gameData = useRef({
    player: { x: 50, y: 50, size: 20 },
    obstacles: [],
    powerUpsActive: [],
    lastObstacleTime: 0,
    lastPowerUpTime: 0,
    keys: {}
  });

  const CANVAS_WIDTH = 800;
  const CANVAS_HEIGHT = 600;

  // Initialize canvas
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    
    canvas.width = CANVAS_WIDTH;
    canvas.height = CANVAS_HEIGHT;
    
    const ctx = canvas.getContext('2d');
    ctx.fillStyle = '#1a1a2e';
    ctx.fillRect(0, 0, CANVAS_WIDTH, CANVAS_HEIGHT);
  }, []);

  // Game loop
  const gameLoop = useCallback((timestamp) => {
    const canvas = canvasRef.current;
    if (!canvas || gameState !== 'playing') return;
    
    const ctx = canvas.getContext('2d');
    const game = gameData.current;
    
    // Clear canvas
    ctx.fillStyle = '#1a1a2e';
    ctx.fillRect(0, 0, CANVAS_WIDTH, CANVAS_HEIGHT);
    
    // Update player position
    if (game.keys['ArrowUp'] && game.player.y > 0) {
      game.player.y -= 5 * gameSpeed;
    }
    if (game.keys['ArrowDown'] && game.player.y < CANVAS_HEIGHT - game.player.size) {
      game.player.y += 5 * gameSpeed;
    }
    if (game.keys['ArrowLeft'] && game.player.x > 0) {
      game.player.x -= 5 * gameSpeed;
    }
    if (game.keys['ArrowRight'] && game.player.x < CANVAS_WIDTH - game.player.size) {
      game.player.x += 5 * gameSpeed;
    }
    
    // Spawn obstacles
    if (timestamp - game.lastObstacleTime > 1000 / gameSpeed) {
      game.obstacles.push({
        x: CANVAS_WIDTH,
        y: Math.random() * (CANVAS_HEIGHT - 40),
        width: 20 + Math.random() * 30,
        height: 20 + Math.random() * 30,
        speed: 3 + Math.random() * 2
      });
      game.lastObstacleTime = timestamp;
    }
    
    // Update obstacles
    game.obstacles = game.obstacles.filter(obstacle => {
      obstacle.x -= obstacle.speed * gameSpeed;
      
      // Check collision
      if (obstacle.x < game.player.x + game.player.size &&
          obstacle.x + obstacle.width > game.player.x &&
          obstacle.y < game.player.y + game.player.size &&
          obstacle.y + obstacle.height > game.player.y) {
        
        if (powerUps.shield > 0) {
          setPowerUps(prev => ({ ...prev, shield: prev.shield - 1 }));
          return false; // Remove obstacle but don't end game
        } else {
          setLives(prev => prev - 1);
          if (lives <= 1) {
            setGameState('gameOver');
            if (score > highScore) {
              setHighScore(score);
              localStorage.setItem('arcadeVault_highScore', score);
            }
          }
          return false;
        }
      }
      
      // Score points for dodging
      if (obstacle.x + obstacle.width < game.player.x && !obstacle.scored) {
        obstacle.scored = true;
        setScore(prev => prev + 10 + combo);
        setCombo(prev => prev + 1);
      }
      
      return obstacle.x > -obstacle.width;
    });
    
    // Draw player
    ctx.fillStyle = '#4ade80';
    ctx.fillRect(game.player.x, game.player.y, game.player.size, game.player.size);
    
    // Draw obstacles
    ctx.fillStyle = '#ef4444';
    game.obstacles.forEach(obstacle => {
      ctx.fillRect(obstacle.x, obstacle.y, obstacle.width, obstacle.height);
    });
    
    // Update game speed and level
    const newLevel = Math.floor(score / 100) + 1;
    if (newLevel > level) {
      setLevel(newLevel);
      setGameSpeed(prev => Math.min(prev + 0.1, 3));
    }
    
    animationRef.current = requestAnimationFrame(gameLoop);
  }, [gameState, gameSpeed, score, highScore, lives, combo, level, powerUps.shield]);

  // Keyboard controls
  useEffect(() => {
    const handleKeyDown = (e) => {
      gameData.current.keys[e.key] = true;
      if (e.key === ' ') {
        e.preventDefault();
        if (gameState === 'playing') {
          setGameState('paused');
        } else if (gameState === 'paused') {
          setGameState('playing');
        }
      }
    };
    
    const handleKeyUp = (e) => {
      gameData.current.keys[e.key] = false;
    };
    
    window.addEventListener('keydown', handleKeyDown);
    window.addEventListener('keyup', handleKeyUp);
    
    return () => {
      window.removeEventListener('keydown', handleKeyDown);
      window.removeEventListener('keyup', handleKeyUp);
    };
  }, [gameState]);

  // Start game loop
  useEffect(() => {
    if (gameState === 'playing') {
      animationRef.current = requestAnimationFrame(gameLoop);
    }
    
    return () => {
      if (animationRef.current) {
        cancelAnimationFrame(animationRef.current);
      }
    };
  }, [gameState, gameLoop]);

  const startGame = () => {
    setGameState('playing');
    setScore(0);
    setCombo(0);
    setLives(3);
    setLevel(1);
    setGameSpeed(1);
    gameData.current.obstacles = [];
    gameData.current.player = { x: 50, y: 50, size: 20 };
  };

  const pauseGame = () => {
    setGameState('paused');
  };

  const resetGame = () => {
    setGameState('menu');
    if (animationRef.current) {
      cancelAnimationFrame(animationRef.current);
    }
  };

  const buyPowerUp = async (type, price) => {
    try {
      await createSession(price);
      setPowerUps(prev => ({
        ...prev,
        [type]: prev[type] + 1
      }));
    } catch (error) {
      console.error('Purchase failed:', error);
    }
  };

  return (
    <div className="w-full max-w-4xl mx-auto">
      {/* Game Stats */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 mb-6">
        <div className="bg-surface rounded-lg p-4 text-center">
          <div className="text-2xl font-bold text-accent">{score}</div>
          <div className="text-sm text-text-muted">Score</div>
        </div>
        <div className="bg-surface rounded-lg p-4 text-center">
          <div className="text-2xl font-bold text-warning">{highScore}</div>
          <div className="text-sm text-text-muted">High Score</div>
        </div>
        <div className="bg-surface rounded-lg p-4 text-center">
          <div className="text-2xl font-bold text-primary">{combo}</div>
          <div className="text-sm text-text-muted">Combo</div>
        </div>
        <div className="bg-surface rounded-lg p-4 text-center">
          <div className="text-2xl font-bold text-success">{level}</div>
          <div className="text-sm text-text-muted">Level</div>
        </div>
      </div>

      {/* Game Canvas */}
      <div className="relative">
        <canvas
          ref={canvasRef}
          className="game-canvas w-full max-w-full h-auto"
          style={{ aspectRatio: '4/3' }}
        />
        
        {/* Game Overlay */}
        {gameState === 'menu' && (
          <div className="absolute inset-0 bg-bg/90 flex items-center justify-center">
            <div className="text-center">
              <h2 className="text-4xl font-bold bg-gradient-vault bg-clip-text text-transparent mb-4">
                Reflex Rush
              </h2>
              <p className="text-text-muted mb-6">Use arrow keys to dodge obstacles and build combos!</p>
              <button onClick={startGame} className="btn-primary">
                <Play className="w-5 h-5 mr-2" />
                Start Game
              </button>
            </div>
          </div>
        )}
        
        {gameState === 'paused' && (
          <div className="absolute inset-0 bg-bg/90 flex items-center justify-center">
            <div className="text-center">
              <h2 className="text-2xl font-bold mb-4">Game Paused</h2>
              <div className="flex gap-4">
                <button onClick={() => setGameState('playing')} className="btn-primary">
                  <Play className="w-5 h-5 mr-2" />
                  Resume
                </button>
                <button onClick={resetGame} className="btn-secondary">
                  <RotateCcw className="w-5 h-5 mr-2" />
                  Menu
                </button>
              </div>
            </div>
          </div>
        )}
        
        {gameState === 'gameOver' && (
          <div className="absolute inset-0 bg-bg/90 flex items-center justify-center">
            <div className="text-center">
              <h2 className="text-3xl font-bold text-danger mb-2">Game Over</h2>
              <p className="text-xl mb-2">Final Score: {score}</p>
              {score > highScore && (
                <p className="text-success mb-4">🎉 New High Score!</p>
              )}
              <div className="flex gap-4">
                <button onClick={startGame} className="btn-primary">
                  <Play className="w-5 h-5 mr-2" />
                  Play Again
                </button>
                <button onClick={resetGame} className="btn-secondary">
                  <RotateCcw className="w-5 h-5 mr-2" />
                  Menu
                </button>
              </div>
            </div>
          </div>
        )}
        
        {/* Lives indicator */}
        {gameState === 'playing' && (
          <div className="absolute top-4 right-4 flex gap-2">
            {Array.from({ length: lives }, (_, i) => (
              <div key={i} className="w-3 h-3 bg-success rounded-full" />
            ))}
          </div>
        )}
      </div>

      {/* Power-Up Shop */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mt-6">
        <div className="bg-surface rounded-lg p-4">
          <div className="flex items-center justify-between mb-2">
            <div className="flex items-center">
              <Shield className="w-5 h-5 text-accent mr-2" />
              <span className="font-semibold">Shield</span>
            </div>
            <span className="text-sm text-text-muted">0.002 ETH</span>
          </div>
          <p className="text-sm text-text-muted mb-3">Block one collision</p>
          <div className="flex items-center justify-between">
            <span className="text-sm">Owned: {powerUps.shield}</span>
            <button 
              onClick={() => buyPowerUp('shield', '$0.002')}
              className="btn-primary text-sm px-4 py-2"
            >
              Buy
            </button>
          </div>
        </div>
        
        <div className="bg-surface rounded-lg p-4">
          <div className="flex items-center justify-between mb-2">
            <div className="flex items-center">
              <Clock className="w-5 h-5 text-warning mr-2" />
              <span className="font-semibold">Time Slow</span>
            </div>
            <span className="text-sm text-text-muted">0.003 ETH</span>
          </div>
          <p className="text-sm text-text-muted mb-3">5s of slow motion</p>
          <div className="flex items-center justify-between">
            <span className="text-sm">Owned: {powerUps.timeSlow}</span>
            <button 
              onClick={() => buyPowerUp('timeSlow', '$0.003')}
              className="btn-primary text-sm px-4 py-2"
            >
              Buy
            </button>
          </div>
        </div>
        
        <div className="bg-surface rounded-lg p-4">
          <div className="flex items-center justify-between mb-2">
            <div className="flex items-center">
              <Zap className="w-5 h-5 text-primary mr-2" />
              <span className="font-semibold">Score Boost</span>
            </div>
            <span className="text-sm text-text-muted">0.002 ETH</span>
          </div>
          <p className="text-sm text-text-muted mb-3">2x points for 30s</p>
          <div className="flex items-center justify-between">
            <span className="text-sm">Owned: {powerUps.scoreBoost}</span>
            <button 
              onClick={() => buyPowerUp('scoreBoost', '$0.002')}
              className="btn-primary text-sm px-4 py-2"
            >
              Buy
            </button>
          </div>
        </div>
      </div>

      {/* Game Controls Info */}
      <div className="mt-6 p-4 bg-surface rounded-lg">
        <h3 className="font-semibold mb-2">Controls</h3>
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 text-sm text-text-muted">
          <div>⬆️ ⬇️ ⬅️ ➡️ Move</div>
          <div>Space - Pause</div>
          <div>Green Square - You</div>
          <div>Red Squares - Obstacles</div>
        </div>
      </div>
    </div>
  );
}