import {useState} from 'react';

function Square({value, onSquareClick}){
  return (<button className={`square ${value === "X" ? "x" : value === "O" ? "o" : ""}`} onClick = {onSquareClick}>
    {value}
  </button>
  );
}



function Board({xIsNext, squares, onPlay}) {
  //here the squares is an array state that contains 9 nulls, and setSquares 
  //is the function that we can use to update the squares state.
  //We initialize the squares state with an array of 9 nulls, 
  //which represents an empty tic-tac-toe board.

  //JS supports closure which means an inner function (e.g. handleClick) has 
  //access to variables and functions defined in an outer function 
  //(e.g. Board) so the handleClick function can access the squares 
  //and setSquares variables that are defined in the Board component.
  function handleClick(i){
    if(squares[i] || calculateWinner(squares)) return;
    const nextSquares = squares.slice();
    if(xIsNext){
      nextSquares[i] = "X";
    }else{
      nextSquares[i] = "O";
    }
    onPlay(nextSquares);
  }

  const winner = calculateWinner(squares);
  let status;
  if(winner){
    status = "Winner: " + winner;
  }else{
    status = "Next player: " + (xIsNext ? "X" : "O");
  }

  const isDraw = isAllFilled(squares) && !winner;
  if(isDraw){
    status = "It's a draw!";
  }
  //Here is why this doesn’t work. The handleClick(0) call will be a part 
  //of rendering the board component. Because handleClick(0) alters the 
  //state of the board component by calling setSquares, your entire board 
  //component will be re-rendered again. But this runs handleClick(0) again, 
  //leading to an infinite loop:
  return (
    <>
    <div className="board-inner">
      <div className = "status">
        <h1>{status}</h1>
      </div>
      <div className="board-row">
        <Square value = {squares[0]} onSquareClick={() => handleClick(0)}/> 
        <Square value = {squares[1]} onSquareClick={() => handleClick(1)}/>
        <Square value = {squares[2]} onSquareClick={() => handleClick(2)}/>
      </div>
      <div className="board-row">
        <Square value = {squares[3]} onSquareClick={() => handleClick(3)}/>
        <Square value = {squares[4]} onSquareClick={() => handleClick(4)}/>
        <Square value = {squares[5]} onSquareClick={() => handleClick(5)}/>
      </div>
      <div className="board-row">
        <Square value = {squares[6]} onSquareClick={() => handleClick(6)}/>
        <Square value = {squares[7]} onSquareClick={() => handleClick(7)}/>
        <Square value = {squares[8]} onSquareClick={() => handleClick(8)}/>
      </div>
    </div>
    </>
  );
}


function calculateWinner(squares){
  const lines = [
    [0,1,2],
    [3,4,5],
    [6,7,8],
    [0,3,6],
    [1,4,7],
    [2,5,8],
    [0,4,8],
    [2,4,6],
  ]

  for(let i = 0; i < lines.length; i++){
    const [a,b,c] = lines[i];
    if(squares[a] && squares[a] === squares[b] && squares[a] === squares[c]){
      return squares[a];
    }
  }
  return null;
}

function isAllFilled(squares){
  for(let i = 0; i < squares.length; i++){
    if(!squares[i]) return false;
  }
  return true;
}


export default function Game(){
  const [xIsNext, setXIsNext] = useState(true);
  const [history, setHistory] = useState([Array(9).fill(null)]); //an array of array of 9 nulls, representing the initial state of the board
  const [currentMove, setCurrentMove] = useState(0); //the current move number, starting from 0
  const currentSquares = history[currentMove]; //the current state of the board, which is the last element in the history array
 
  function handlePlay(nextSquares){
    const nextHistory = [...history.slice(0,currentMove+1),nextSquares]; //create a new history array that includes the current move and the next move
    setHistory(nextHistory); //update the history state with the new history array
    setCurrentMove(nextHistory.length-1); //update the current move number to the last element in the history array
    setXIsNext(prev => !prev);
  }

  function jumpTo(nextMove){
    setCurrentMove(nextMove);
    setXIsNext(nextMove % 2 === 0);
  }

  const moves = history.map((squares,move)=>{
    let description;
    if(move > 0){
      description = "Go to move #" + move;
    }else{
      description = "Game start";
    }
    return(
      <li key = {move}>
        <button onClick={() => jumpTo(move)}>{description}</button>
      </li>
    );
  });

  return(
    <div className="board-container">
      <div className="game-info">
        <ol>
          {moves}
        </ol>
      </div>
      <div className="game-board">
        <Board xIsNext = {xIsNext} squares = {currentSquares} onPlay = {handlePlay}/>
      </div>
      
    </div>
  );
}