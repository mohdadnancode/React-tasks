import React, { useEffect, useRef, useState } from "react";
import "./Countdown.css";

function Countdown() {
  const [inputTime, setInputTime] = useState("");
  const [timeLeft, setTimeLeft] = useState(0);
  const [isCounting, setIsCounting] = useState(false);
  const intervalRef = useRef(null);

  function handleInput(e) {
    setInputTime(Number(e.target.value));
  }

  function start() {
    if (isCounting) return;
    if (!inputTime || inputTime <= 0) return;

    const totalMs = inputTime * 1000;
    const endTime = Date.now() + totalMs;

    setIsCounting(true);

    intervalRef.current = setInterval(() => {
      const diff = endTime - Date.now();

      if (diff <= 0) {
        clearInterval(intervalRef.current);
        setTimeLeft(0);
        setIsCounting(false);
      } else {
        setTimeLeft(diff);
      }
    }, 10);
  }

  function stop() {
    clearInterval(intervalRef.current);
    setIsCounting(false);
  }

  function reset() {
    clearInterval(intervalRef.current);
    setTimeLeft(inputTime);
    setIsCounting(false);
  }

  useEffect(() => {
    return () => clearInterval(intervalRef.current);
  }, []);

  function format(){
    let hr = Math.floor(timeLeft / (1000 *60 *60));
    let min = Math.floor(timeLeft / (1000 *60) %60);
    let sec = Math.floor(timeLeft / (1000) %60);
    let mil = Math.floor(timeLeft % (1000) /10);

    hr = String(hr).padStart(2, "0");
    min = String(min).padStart(2, "0");
    sec = String(sec).padStart(2, "0");
    mil = String(mil).padStart(2, "0");

    return `${min}:${sec}:${mil}`

  }

  return (
    <div className="container">
      <h2>Countdown Timer</h2>

      <input
        placeholder="Enter seconds"
        value={inputTime}
        onChange={handleInput}
      />

      <div className="time">{format()}</div>

      <div className="controls">
        <button className="start-btn" onClick={start}>Start</button>
        <button className="stop-btn" onClick={stop}>Stop</button>
        <button className="reset-btn" onClick={reset}>Reset</button>
      </div>
    </div>
  );
}

export default Countdown;
