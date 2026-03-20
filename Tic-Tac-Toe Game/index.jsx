const { useState } = React;

export function Board() {
  const [squares, setSquares] = useState(Array(9).fill(null));

  function handleClick(i) {
  if (squares[i] || calculateWinner(squares)) {
    return;
  }

  const nextSquares = squares.slice();
  
  if (xIsNext) {
    nextSquares[i] = "X";
  } else {
    nextSquares[i] = "O";
  }
  
  setSquares(nextSquares);
  setXIsNext(!xIsNext);
}

function calculateWinner(squares) {
  const lines = [
    [0, 1, 2], [3, 4, 5], [6, 7, 8],
    [0, 3, 6], [1, 4, 7], [2, 5, 8],
    [0, 4, 8], [2, 4, 6],
  ];

  for (let i = 0; i < lines.length; i++) {
    const [a, b, c] = lines[i];
    
    if (squares[a] && squares[a] === squares[b] && squares[a] === squares[c]) {
      return squares[a]; 
    }
  }
  return null; 
}

function resetGame() {
  setSquares(Array(9).fill(null));
  setXIsNext(true); 
}

  const [xIsNext, setXIsNext] = useState(true);
  const winner = calculateWinner(squares);
  
  let status;
  if (winner) {
    status = "Winner: " + winner;
  } else if(!squares.includes(null)) {
    status = "Draw!";
  }
  else {
    status = "Next player: " + (xIsNext ? "X" : "O");
  }

  return (
    <div className="main">
      <h1>Tic Tac Toe</h1>
      <p>{status}</p>
      <div className="game">
        <button className="square" onClick={() => handleClick(0)}>{squares[0]}</button>
        <button className="square" onClick={() => handleClick(1)}>{squares[1]}</button>
        <button className="square" onClick={() => handleClick(2)}>{squares[2]}</button>
        <button className="square" onClick={() => handleClick(3)}>{squares[3]}</button>
        <button className="square" onClick={() => handleClick(4)}>{squares[4]}</button>
        <button className="square" onClick={() => handleClick(5)}>{squares[5]}</button>
        <button className="square" onClick={() => handleClick(6)}>{squares[6]}</button>
        <button className="square" onClick={() => handleClick(7)}>{squares[7]}</button>
        <button className="square" onClick={() => handleClick(8)}>{squares[8]}</button>
      </div>
      <button id="reset" onClick={() => resetGame()}>Reset Game</button>
    </div>
  );
}
