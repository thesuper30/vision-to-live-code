import { useState, useEffect } from "react";
import { Link } from "react-router-dom";

interface TimeLeft {
  days: number;
  hours: number;
  minutes: number;
  seconds: number;
}

interface CountdownTimerProps {
  targetDate: Date;
}

const CountdownTimer = ({ targetDate }: CountdownTimerProps) => {
  const [timeLeft, setTimeLeft] = useState<TimeLeft>({ days: 0, hours: 0, minutes: 0, seconds: 0 });

  useEffect(() => {
    const calculateTimeLeft = () => {
      const difference = targetDate.getTime() - new Date().getTime();

      if (difference > 0) {
        setTimeLeft({
          days: Math.floor(difference / (1000 * 60 * 60 * 24)),
          hours: Math.floor((difference / (1000 * 60 * 60)) % 24),
          minutes: Math.floor((difference / 1000 / 60) % 60),
          seconds: Math.floor((difference / 1000) % 60),
        });
      }
    };

    calculateTimeLeft();
    const timer = setInterval(calculateTimeLeft, 1000);

    return () => clearInterval(timer);
  }, [targetDate]);

  const timeUnits = [
    { label: "Days", value: timeLeft.days },
    { label: "Hours", value: timeLeft.hours },
    { label: "Minutes", value: timeLeft.minutes },
    { label: "Seconds", value: timeLeft.seconds },
  ];

  return (
    <div className="bg-white/5 backdrop-blur-md p-8 rounded-3xl border border-white/10 shadow-2xl text-center">
      <h4 className="font-heading font-bold text-xl text-white/80 mb-8 uppercase tracking-wider">
        Next Session Starts In
      </h4>

      <div className="flex justify-center gap-3 md:gap-4 flex-wrap">
        {timeUnits.map((unit, index) => (
          <div key={unit.label} className="flex items-center">
            <div className="bg-gradient-to-br from-white/10 to-white/5 backdrop-blur-sm rounded-2xl p-5 min-w-[80px] md:min-w-[100px] border border-white/10">
              <div className="font-stat text-4xl md:text-5xl text-gradient-cyan leading-none">
                {String(unit.value).padStart(2, "0")}
              </div>
              <div className="font-body text-xs uppercase tracking-widest text-steel-gray/70 mt-3">
                {unit.label}
              </div>
            </div>
            {index < timeUnits.length - 1 && (
              <span className="font-stat text-3xl md:text-4xl text-white/20 mx-1 hidden md:block">
                :
              </span>
            )}
          </div>
        ))}
      </div>

      <Link to="/contact" className="btn-primary mt-10 inline-flex">
        BOOK NOW
      </Link>
    </div>
  );
};

export default CountdownTimer;