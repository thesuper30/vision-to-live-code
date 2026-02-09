import { useState, useEffect } from "react";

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
    <div className="bg-racing-black p-8 border-4 border-electric-cyan shadow-[8px_8px_0px_hsl(195,100%,45%,0.3)] text-center">
      <h4 className="font-heading font-bold text-2xl text-white mb-6">
        NEXT SESSION STARTS IN
      </h4>

      <div className="flex justify-center gap-3 md:gap-6 flex-wrap">
        {timeUnits.map((unit, index) => (
          <div key={unit.label} className="flex items-center">
            <div className="bg-white/10 border-2 border-electric-cyan p-4 min-w-[70px] md:min-w-[100px]">
              <div
                className="font-stat text-3xl md:text-5xl text-electric-cyan leading-none"
                style={{ perspective: "1000px" }}
              >
                {String(unit.value).padStart(2, "0")}
              </div>
              <div className="font-body text-xs uppercase tracking-widest text-white mt-2">
                {unit.label}
              </div>
            </div>
            {index < timeUnits.length - 1 && (
              <span className="font-stat text-3xl md:text-5xl text-white/50 mx-1 md:mx-2 hidden md:block">
                :
              </span>
            )}
          </div>
        ))}
      </div>

      <a href="#book" className="btn-primary mt-8 inline-flex">
        BOOK NOW
      </a>
    </div>
  );
};

export default CountdownTimer;
