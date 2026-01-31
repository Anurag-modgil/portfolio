import { useState, useCallback } from "react";

interface Cell {
  isMine: boolean;
  isRevealed: boolean;
  isFlagged: boolean;
  neighborMines: number;
}

const GRID_SIZE = 9;
const MINES_COUNT = 10;

function createBoard(): Cell[][] {
  // Create empty board
  const board: Cell[][] = Array(GRID_SIZE).fill(null).map(() =>
    Array(GRID_SIZE).fill(null).map(() => ({
      isMine: false,
      isRevealed: false,
      isFlagged: false,
      neighborMines: 0,
    }))
  );

  // Place mines randomly
  let minesPlaced = 0;
  while (minesPlaced < MINES_COUNT) {
    const row = Math.floor(Math.random() * GRID_SIZE);
    const col = Math.floor(Math.random() * GRID_SIZE);
    if (!board[row][col].isMine) {
      board[row][col].isMine = true;
      minesPlaced++;
    }
  }

  // Calculate neighbor counts
  for (let row = 0; row < GRID_SIZE; row++) {
    for (let col = 0; col < GRID_SIZE; col++) {
      if (!board[row][col].isMine) {
        let count = 0;
        for (let dr = -1; dr <= 1; dr++) {
          for (let dc = -1; dc <= 1; dc++) {
            const nr = row + dr;
            const nc = col + dc;
            if (nr >= 0 && nr < GRID_SIZE && nc >= 0 && nc < GRID_SIZE && board[nr][nc].isMine) {
              count++;
            }
          }
        }
        board[row][col].neighborMines = count;
      }
    }
  }

  return board;
}

export function Minesweeper() {
  const [board, setBoard] = useState<Cell[][]>(createBoard);
  const [gameOver, setGameOver] = useState(false);
  const [won, setWon] = useState(false);
  const [flagsCount, setFlagsCount] = useState(0);

  const revealCell = useCallback((row: number, col: number, currentBoard: Cell[][]): Cell[][] => {
    if (row < 0 || row >= GRID_SIZE || col < 0 || col >= GRID_SIZE) return currentBoard;
    if (currentBoard[row][col].isRevealed || currentBoard[row][col].isFlagged) return currentBoard;

    const newBoard = currentBoard.map(r => r.map(c => ({ ...c })));
    newBoard[row][col].isRevealed = true;

    // If no neighbor mines, reveal neighbors recursively
    if (newBoard[row][col].neighborMines === 0 && !newBoard[row][col].isMine) {
      for (let dr = -1; dr <= 1; dr++) {
        for (let dc = -1; dc <= 1; dc++) {
          if (dr !== 0 || dc !== 0) {
            const result = revealCell(row + dr, col + dc, newBoard);
            // Copy revealed state from result
            for (let r = 0; r < GRID_SIZE; r++) {
              for (let c = 0; c < GRID_SIZE; c++) {
                newBoard[r][c].isRevealed = result[r][c].isRevealed;
              }
            }
          }
        }
      }
    }

    return newBoard;
  }, []);

  const checkWin = useCallback((currentBoard: Cell[][]): boolean => {
    for (let row = 0; row < GRID_SIZE; row++) {
      for (let col = 0; col < GRID_SIZE; col++) {
        if (!currentBoard[row][col].isMine && !currentBoard[row][col].isRevealed) {
          return false;
        }
      }
    }
    return true;
  }, []);

  const handleClick = useCallback((row: number, col: number) => {
    if (gameOver || won) return;
    if (board[row][col].isFlagged) return;

    if (board[row][col].isMine) {
      // Game over - reveal all mines
      const newBoard = board.map(r => r.map(c => ({
        ...c,
        isRevealed: c.isMine ? true : c.isRevealed,
      })));
      setBoard(newBoard);
      setGameOver(true);
      return;
    }

    const newBoard = revealCell(row, col, board);
    setBoard(newBoard);

    if (checkWin(newBoard)) {
      setWon(true);
    }
  }, [board, gameOver, won, revealCell, checkWin]);

  const handleRightClick = useCallback((e: React.MouseEvent, row: number, col: number) => {
    e.preventDefault();
    if (gameOver || won) return;
    if (board[row][col].isRevealed) return;

    const newBoard = board.map(r => r.map(c => ({ ...c })));
    newBoard[row][col].isFlagged = !newBoard[row][col].isFlagged;
    setBoard(newBoard);
    setFlagsCount(prev => newBoard[row][col].isFlagged ? prev + 1 : prev - 1);
  }, [board, gameOver, won]);

  const resetGame = useCallback(() => {
    setBoard(createBoard());
    setGameOver(false);
    setWon(false);
    setFlagsCount(0);
  }, []);

  const getCellContent = (cell: Cell): string => {
    if (cell.isFlagged) return "🚩";
    if (!cell.isRevealed) return "";
    if (cell.isMine) return "💣";
    if (cell.neighborMines === 0) return "";
    return cell.neighborMines.toString();
  };

  const getCellColor = (count: number): string => {
    const colors: Record<number, string> = {
      1: "text-blue-600",
      2: "text-green-600",
      3: "text-red-600",
      4: "text-purple-800",
      5: "text-orange-700",
      6: "text-cyan-600",
      7: "text-black",
      8: "text-gray-600",
    };
    return colors[count] || "";
  };

  return (
    <div className="flex flex-col items-center gap-4">
      {/* Header */}
      <div className="flex items-center justify-between w-full px-2 py-2 bg-secondary border-[2px] border-foreground">
        <div className="flex items-center gap-2 font-mono text-lg">
          <span>💣</span>
          <span>{MINES_COUNT - flagsCount}</span>
        </div>
        <button
          onClick={resetGame}
          className="w-8 h-8 border-[2px] border-foreground bg-card hover:bg-accent/30 flex items-center justify-center text-xl"
        >
          {gameOver ? "😵" : won ? "😎" : "🙂"}
        </button>
        <div className="font-mono text-lg">
          {gameOver ? "GAME OVER" : won ? "YOU WIN!" : ""}
        </div>
      </div>

      {/* Game Board */}
      <div 
        className="grid gap-0 border-[3px] border-foreground bg-secondary p-1"
        style={{ gridTemplateColumns: `repeat(${GRID_SIZE}, 1fr)` }}
      >
        {board.map((row, rowIdx) =>
          row.map((cell, colIdx) => (
            <button
              key={`${rowIdx}-${colIdx}`}
              onClick={() => handleClick(rowIdx, colIdx)}
              onContextMenu={(e) => handleRightClick(e, rowIdx, colIdx)}
              disabled={cell.isRevealed && !cell.isMine}
              className={`
                w-7 h-7 border border-foreground/30 flex items-center justify-center
                font-bold text-sm transition-colors
                ${cell.isRevealed 
                  ? "bg-card" 
                  : "bg-secondary hover:bg-accent/30 shadow-[inset_1px_1px_0_hsl(0_0%_100%/0.5),inset_-1px_-1px_0_hsl(0_0%_0%/0.3)]"
                }
                ${cell.isMine && cell.isRevealed ? "bg-destructive/30" : ""}
                ${getCellColor(cell.neighborMines)}
              `}
            >
              {getCellContent(cell)}
            </button>
          ))
        )}
      </div>

      <p className="pixel-text-sm text-muted-foreground text-center">
        Left click to reveal • Right click to flag
      </p>
    </div>
  );
}
