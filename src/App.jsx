import React, { useState, useEffect } from 'react';
import { RotateCcw, Trophy, Users, Gamepad2, Zap } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

const TicTacToe = () => {
  const [board, setBoard] = useState(Array(9).fill(null));
  const [currentPlayer, setCurrentPlayer] = useState('X');
  const [winner, setWinner] = useState(null);
  const [isDraw, setIsDraw] = useState(false);
  const [gameCount, setGameCount] = useState(0);
  const [winningLine, setWinningLine] = useState([]);
  const [scores, setScores] = useState({ X: 0, O: 0, draws: 0 });

  // Função para verificar o vencedor
  const checkWinner = (squares) => {
    const lines = [
      [0, 1, 2], [3, 4, 5], [6, 7, 8], // linhas
      [0, 3, 6], [1, 4, 7], [2, 5, 8], // colunas
      [0, 4, 8], [2, 4, 6], // diagonais
    ];

    for (let i = 0; i < lines.length; i++) {
      const [a, b, c] = lines[i];
      if (squares[a] && squares[a] === squares[b] && squares[a] === squares[c]) {
        setWinningLine([a, b, c]);
        return squares[a];
      }
    }
    return null;
  };

  // Função para verificar empate
  const checkDraw = (squares) => {
    return squares.every(square => square !== null) && !checkWinner(squares);
  };

  // Função para lidar com o clique no quadrado
  const handleSquareClick = (index) => {
    if (board[index] || winner || isDraw) return;

    const newBoard = [...board];
    newBoard[index] = currentPlayer;
    setBoard(newBoard);

    const gameWinner = checkWinner(newBoard);
    const gameDraw = checkDraw(newBoard);

    if (gameWinner) {
      setWinner(gameWinner);
      setScores(prev => ({
        ...prev,
        [gameWinner]: prev[gameWinner] + 1
      }));
    } else if (gameDraw) {
      setIsDraw(true);
      setScores(prev => ({
        ...prev,
        draws: prev.draws + 1
      }));
    } else {
      // Alternar player usando módulo
      setCurrentPlayer(currentPlayer === 'X' ? 'O' : 'X');
    }
  };

  // Função para reiniciar o jogo
  const restartGame = () => {
    setBoard(Array(9).fill(null));
    setCurrentPlayer('X');
    setWinner(null);
    setIsDraw(false);
    setWinningLine([]);
    setGameCount(gameCount + 1);
  };

  // Função para resetar pontuação
  const resetScores = () => {
    setScores({ X: 0, O: 0, draws: 0 });
    restartGame();
  };

  // Componente do quadrado individual
  const Square = ({ value, onClick, index, isWinning }) => (
    <motion.button
      whileHover={{ scale: value ? 1 : 1.05 }}
      whileTap={{ scale: 0.95 }}
      onClick={onClick}
      className={`
        game-square relative overflow-hidden
        ${value === 'X' ? 'player-x' : value === 'O' ? 'player-o' : ''}
        ${isWinning ? 'ring-2 ring-yellow-400 bg-yellow-900/30' : ''}
        ${!value && !winner && !isDraw ? 'cursor-pointer' : 'cursor-not-allowed'}
      `}
      disabled={!!value || !!winner || isDraw}
    >
      <AnimatePresence>
        {value && (
          <motion.span
            initial={{ scale: 0, rotate: -180 }}
            animate={{ scale: 1, rotate: 0 }}
            exit={{ scale: 0, rotate: 180 }}
            transition={{ type: "spring", stiffness: 300, damping: 20 }}
            className="inline-block"
          >
            {value}
          </motion.span>
        )}
      </AnimatePresence>

      {!value && !winner && !isDraw && (
        <motion.div
          initial={{ opacity: 0 }}
          whileHover={{ opacity: 0.3 }}
          className="absolute inset-0 bg-gradient-to-br from-blue-500/20 to-purple-500/20"
        />
      )}
    </motion.button>
  );

  // Componente do tabuleiro
  const Board = () => (
    <motion.div
      initial={{ scale: 0.8, opacity: 0 }}
      animate={{ scale: 1, opacity: 1 }}
      transition={{ duration: 0.5 }}
      className="game-board"
    >
      {board.map((square, index) => (
        <Square
          key={`${gameCount}-${index}`}
          value={square}
          onClick={() => handleSquareClick(index)}
          index={index}
          isWinning={winningLine.includes(index)}
        />
      ))}
    </motion.div>
  );

  // Componente de placar
  const Scoreboard = () => (
    <motion.div
      initial={{ y: -20, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      className="flex justify-center space-x-6 mb-6"
    >
      <div className="text-center p-3 bg-slate-800/60 rounded-lg border border-slate-600/50 backdrop-blur-sm">
        <div className="text-blue-400 font-bold text-lg">Player X</div>
        <div className="text-2xl font-bold text-white">{scores.X}</div>
      </div>

      <div className="text-center p-3 bg-slate-800/60 rounded-lg border border-slate-600/50 backdrop-blur-sm">
        <div className="text-slate-400 font-bold text-lg">Empates</div>
        <div className="text-2xl font-bold text-white">{scores.draws}</div>
      </div>

      <div className="text-center p-3 bg-slate-800/60 rounded-lg border border-slate-600/50 backdrop-blur-sm">
        <div className="text-red-400 font-bold text-lg">Player O</div>
        <div className="text-2xl font-bold text-white">{scores.O}</div>
      </div>
    </motion.div>
  );

  // Componente de status do jogo
  const GameStatus = () => {
    if (winner) {
      return (
        <motion.div
          initial={{ scale: 0.8, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          className="status-card winner-card"
        >
          <Trophy className="w-7 h-7 text-yellow-400" />
          <span>
            Player {winner} Venceu! 🎉
          </span>
        </motion.div>
      );
    }

    if (isDraw) {
      return (
        <motion.div
          initial={{ scale: 0.8, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          className="status-card draw-card"
        >
          <Users className="w-7 h-7 text-orange-400" />
          <span>Empate! 🤝</span>
        </motion.div>
      );
    }

    return (
      <motion.div
        initial={{ scale: 0.8, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        className="status-card current-player-card"
      >
        <Gamepad2 className="w-7 h-7 text-slate-400" />
        <span>
          Vez do Player:
          <span className={`ml-2 font-black ${currentPlayer === 'X' ? 'text-blue-400' : 'text-red-400'}`}>
            {currentPlayer}
          </span>
        </span>
      </motion.div>
    );
  };

  // Componente de efeitos visuais de fundo
  const BackgroundEffects = () => (
    <div className="fixed inset-0 overflow-hidden pointer-events-none">
      <div className="absolute top-20 left-20 w-32 h-32 bg-blue-500/10 rounded-full blur-xl animate-pulse" />
      <div className="absolute bottom-20 right-20 w-40 h-40 bg-purple-500/10 rounded-full blur-xl animate-pulse"
           style={{ animationDelay: '1s' }} />
      <div className="absolute top-1/2 left-1/4 w-24 h-24 bg-red-500/10 rounded-full blur-xl animate-pulse"
           style={{ animationDelay: '2s' }} />
    </div>
  );

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900 flex items-center justify-center p-4 relative">
      <BackgroundEffects />

      <div className="text-center space-y-8 z-10 relative">
        {/* Título */}
        <motion.div
          initial={{ y: -30, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ duration: 0.6 }}
          className="space-y-3"
        >
          <h1 className="text-6xl font-black text-transparent bg-clip-text bg-gradient-to-r from-blue-400 via-purple-400 to-red-400 tracking-wide">
            TIC TAC TOE
          </h1>
          <p className="text-slate-400 text-xl font-medium flex items-center justify-center space-x-2">
            <Zap className="w-5 h-5" />
            <span>Jogo da Velha Moderno</span>
            <Zap className="w-5 h-5" />
          </p>
        </motion.div>

        {/* Placar */}
        <Scoreboard />

        {/* Status do jogo */}
        <GameStatus />

        {/* Tabuleiro */}
        <div className="flex justify-center">
          <Board />
        </div>

        {/* Botões */}
        <motion.div
          initial={{ y: 30, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ delay: 0.3, duration: 0.6 }}
          className="flex space-x-4 justify-center"
        >
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={restartGame}
            className="restart-button"
          >
            <RotateCcw className="w-5 h-5" />
            <span>Novo Jogo</span>
          </motion.button>

          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={resetScores}
            className="restart-button bg-gradient-to-r from-red-600 to-red-700 hover:from-red-700 hover:to-red-800"
          >
            <Trophy className="w-5 h-5" />
            <span>Reset Placar</span>
          </motion.button>
        </motion.div>

        {/* Instruções */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.5, duration: 0.6 }}
          className="text-slate-400 text-sm space-y-2 max-w-md mx-auto"
        >
          <p className="flex items-center justify-center space-x-2">
            <span>Clique em um quadrado para fazer sua jogada</span>
          </p>
          <p className="text-xs flex items-center justify-center space-x-1">
            <span className="player-x font-semibold">Player X</span>
            <span>vs</span>
            <span className="player-o font-semibold">Player O</span>
          </p>
        </motion.div>

        {/* Contador de partidas */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.7, duration: 0.6 }}
          className="text-slate-500 text-xs bg-slate-800/30 px-3 py-1 rounded-full border border-slate-700/30 backdrop-blur-sm"
        >
          Partida #{gameCount + 1}
        </motion.div>
      </div>
    </div>
  );
};

export default TicTacToe;
