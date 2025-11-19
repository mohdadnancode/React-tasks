import React, { useEffect, useRef, useState } from "react";
import "./Stopwatch.css";

// function Stopwatch() {
//       const [isRunning, setIsRunning] = useState(false);
//       const [elapsedTime, setElepsedTime] = useState(0);
//       const intervalIdRef = useRef(null);
//       const startTimeRef = useRef(0);

//       useEffect(() => {

//           if(isRunning){
//               intervalIdRef.current = setInterval(() => {
//                   setElepsedTime(Date.now() - startTimeRef.current)
//               }, 10);
//           }

//           return () => {
//               clearInterval(intervalIdRef.current)
//           }

//       }, [isRunning])

//       function start(){
//           setIsRunning(true);
//           startTimeRef.current = Date.now() - elapsedTime;

//       }

//       function stop(){
//           setIsRunning(false);

//       }

//       function reset(){
//           setElepsedTime(0);
//           setIsRunning(false);

//       }

//       function formatTime(){

//           let hr = Math.floor(elapsedTime / (1000 * 60 * 60));
//           let min = Math.floor(elapsedTime / (1000 * 60) % 60);
//           let sec = Math.floor(elapsedTime / (1000) % 60);
//           let mil = Math.floor((elapsedTime % 1000) / 10);

//           hr = String(hr).padStart(2, "0");
//           min = String(min).padStart(2, "0");
//           sec = String(sec).padStart(2, "0");
//           mil = String(mil).padStart(2, "0");

//           return `${hr}:${min}:${sec}:${mil}`
//       }

//     return (
//       <div className='stopwatch'>
//           <div className="display">{formatTime()}</div>
//           <div className="controls">
//               <button onClick={start} className='start-btn'>Start</button>
//               <button onClick={stop} className='stop-btn'>Stop</button>
//               <button onClick={reset} className='reset-btn'>Reset</button>
//           </div>

//       </div>
//     )
// }

function Stopwatch() {
  const [time, setTime] = useState(0); 
  const [isRunning, setIsRunning] = useState(false);
  const intervalRef = useRef(null);

  function startTimer() {
    if(!isRunning){
        setIsRunning(true);
        const startTime = Date.now() - time;
        intervalRef.current = setInterval(() => {
            setTime(Date.now() - startTime);
        }, 10);
    }
  };

  function stopTimer() {
    clearInterval(intervalRef.current);
    setIsRunning(false);
  };

  function resetTimer() {
    clearInterval(intervalRef.current);
    setTime(0);
    setIsRunning(false);
  };

  useEffect(() => {
    return () => clearInterval(intervalRef.current);
  }, []);

  function format(){
    let hr = Math.floor(time / (1000 * 60 * 60));
    let min = Math.floor(time / (1000 * 60) % 60);
    let sec = Math.floor(time / (1000) % 60);
    let mil = Math.floor((time % 1000) / 10)

    hr = String(hr).padStart(2, "0");
    min = String(min).padStart(2, "0");
    sec = String(sec).padStart(2, "0");
    mil = String(mil).padStart(2, "0");

    return `${hr}:${min}:${sec}:${mil}`

  }

  return (
    <div className="stopwatch-container">
      <h2>Stopwatch</h2>

      <div className="time-display">
        {format()}
      </div>

      <div className="button-group">
        <button onClick={startTimer} disabled={isRunning}>
          Start
        </button>
        <button onClick={stopTimer}>Stop</button>
        <button onClick={resetTimer}>Reset</button>
      </div>
    </div>
  );
}

export default Stopwatch;
