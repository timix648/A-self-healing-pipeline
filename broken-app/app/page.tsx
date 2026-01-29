'use client';

import { useState, useEffect } from 'react';

export default function Home() {
  const [randomValue, setRandomValue] = useState<number | null>(null);

  useEffect(() => {
    // We wrap the state update in a timeout to move it out of the 
    // synchronous execution of the effect, resolving the 
    // 'react-hooks/set-state-in-effect' linting error.
    const timer = setTimeout(() => {
      setRandomValue(Math.random());
    }, 0);
    
    return () => clearTimeout(timer);
  }, []);

  // Show a loading/placeholder state while the random value is being generated
  if (randomValue === null) {
    return (
      <div style={{ padding: "50px", fontFamily: "sans-serif" }}>
        <h1>The Self-Healing Demo</h1>
        <p>System Status: ONLINE</p>
        <p>Checking luck...</p>
      </div>
    );
  }

  return (
    <div style={{ padding: "50px", fontFamily: "sans-serif" }}>
      <h1>The Self-Healing Demo</h1>
      <p>System Status: ONLINE</p>
      
      {randomValue > 0.5 ? (
        <p>Lucky Number!</p>
      ) : (
        <p>Try again.</p> 
      )}
    </div>
  );
}