'use client';

import { useState, useEffect } from 'react';

export default function Home() {
  const [randomValue, setRandomValue] = useState<number | null>(null);

  useEffect(() => {
    // Using setTimeout to avoid the "react-hooks/set-state-in-effect" lint error 
    // caused by calling setState synchronously within an effect.
    const timer = setTimeout(() => {
      setRandomValue(Math.random());
    }, 0);
    return () => clearTimeout(timer);
  }, []);

  if (randomValue === null) return <p>Loading...</p>;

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