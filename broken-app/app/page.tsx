'use client';

import { useState, useEffect } from 'react';

export default function Home() {
  const [luckyNumber, setLuckyNumber] = useState<number | null>(null);

  useEffect(() => {
    // We use a timeout to move the state update out of the synchronous execution
    // flow of the effect. This satisfies the 'react-hooks/set-state-in-effect'
    // rule by preventing a synchronous cascading render during hydration.
    const timer = setTimeout(() => {
      setLuckyNumber(Math.random());
    }, 0);

    return () => clearTimeout(timer);
  }, []);

  // Standard loading state to prevent hydration mismatch between server and client
  if (luckyNumber === null) {
    return (
      <div style={{ padding: "50px", fontFamily: "sans-serif" }}>
        <p>Loading...</p>
      </div>
    );
  }

  return (
    <div style={{ padding: "50px", fontFamily: "sans-serif" }}>
      <h1>The Self-Healing Demo</h1>
      <p>System Status: ONLINE</p>
      
      {luckyNumber > 0.5 ? (
        <p>Lucky! Your number is {luckyNumber.toFixed(4)}</p>
      ) : (
        <p>Better luck next time! Your number is {luckyNumber.toFixed(4)}</p>
      )}
    </div>
  );
}