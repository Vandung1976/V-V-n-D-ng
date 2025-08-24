
import React, { useState, useEffect } from 'react';

const calculateTimeLeft = () => {
  const now = new Date();
  const endOfDay = new Date(now.getFullYear(), now.getMonth(), now.getDate(), 23, 59, 59, 999);
  const difference = endOfDay.getTime() - now.getTime();

  let timeLeft = {
    hours: '00',
    minutes: '00',
    seconds: '00'
  };

  if (difference > 0) {
    timeLeft = {
      hours: String(Math.floor((difference / (1000 * 60 * 60)) % 24)).padStart(2, '0'),
      minutes: String(Math.floor((difference / 1000 / 60) % 60)).padStart(2, '0'),
      seconds: String(Math.floor((difference / 1000) % 60)).padStart(2, '0'),
    };
  }
  return timeLeft;
};

const CountdownTimer: React.FC = () => {
  const [timeLeft, setTimeLeft] = useState(calculateTimeLeft());

  useEffect(() => {
    const timer = setTimeout(() => {
      setTimeLeft(calculateTimeLeft());
    }, 1000);
    return () => clearTimeout(timer);
  });

  return (
    <div className="flex justify-center space-x-4">
      {Object.entries(timeLeft).map(([interval, value]) => (
        <div key={interval} className="flex flex-col items-center">
          <div className="text-2xl font-bold text-accent-primary bg-surface p-3 rounded-lg w-16 h-16 flex items-center justify-center">
            {value}
          </div>
          <span className="text-xs text-subtle-text uppercase mt-1">{interval}</span>
        </div>
      ))}
    </div>
  );
};

export default CountdownTimer;