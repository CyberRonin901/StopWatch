// Stopwatch using Date.now()

import React, { useEffect, useRef, useState } from "react"

export default function App(){
  const [time, setTime] = useState(0);
  const startTimeRef = useRef(0); // for keeping track of time when stopwatch started (used for elapsed time)
  const intervalRef = useRef(0); // used for clearing intervals
  const [isRunning, setRunning] = useState(false);
  const [laps, setLaps] = useState([]);
  
  function start(){
    if(!isRunning) {
      setRunning(true);
      startTimeRef.current = Date.now() - time; // for correct time if paused previously
      // 'time' stores value from 0 to current time
      // Date.now() - time gives the timestamp where Date.now() - startTimeRef.current === time
    }
    intervalRef.current = setInterval(() => {
      setTime(Date.now() - startTimeRef.current); // elapsed time
    }, 50);
    
  }

  function stop(){
    setRunning(false);
    clearInterval(intervalRef.current);
  }

  function reset(){
    setRunning(false);
    setTime(0);
    clearInterval(intervalRef.current);
    setLaps([]);
  }

  function recordLap(){
    if(isRunning){
      setLaps(prev => [time, ...prev]);
    }
  }

  useEffect(() => {
    return () => clearInterval(intervalRef.current);
  }, []);

  function formatTime(ms) {
    const minutes = Math.floor(ms / 60000);
    const seconds = Math.floor((ms % 60000) / 1000);
    const milliseconds = Math.floor((ms % 1000) / 10);
    return `${String(minutes).padStart(2, "0")}:${String(seconds).padStart(2, "0")}.${String(milliseconds).padStart(2, "0")}`;
  };

  return(
    <div className="text-light pt-5 w-100 d-flex flex-column align-items-center">

      <p className="display-4" style={{textAlign: 'center'}}>{formatTime(time)}</p>

      <div className="d-flex justify-content-center btn-group w-25">
        <button className="btn btn-primary"
          onClick={!isRunning ? start : stop}
        >
          {!isRunning ? "Start" : "Stop"}
        </button>
        <button className="btn btn-primary"
          onClick={recordLap} disabled={!isRunning}
        >
          Lap
        </button>
        <button className="btn btn-primary"
          onClick={reset}
        >
          Reset
        </button>
      </div>

      <ul className="list-group w-25 pt-3">
      {laps.map((lap, i) => {
          return (
            <li className="list-group-item text-light bg-transparent"
              key={i}>
              {laps.length - i}.&emsp;{formatTime(lap)}
            </li>
            )
        })
      }
      </ul>
    </div>
  )
}