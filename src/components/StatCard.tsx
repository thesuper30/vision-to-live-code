import { useEffect, useState, useRef } from "react";

interface StatCardProps {
  number: number;
  suffix?: string;
  label: string;
  delay?: number;
}

const StatCard = ({ number, suffix = "", label, delay = 0 }: StatCardProps) => {
  const [count, setCount] = useState(0);
  const [isVisible, setIsVisible] = useState(false);
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
          observer.disconnect();
        }
      },
      { threshold: 0.2 }
    );

    if (ref.current) {
      observer.observe(ref.current);
    }

    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (!isVisible) return;

    const timer = setTimeout(() => {
      const duration = 1500;
      const steps = 60;
      const increment = number / steps;
      let current = 0;

      const counter = setInterval(() => {
        current += increment;
        if (current >= number) {
          setCount(number);
          clearInterval(counter);
        } else {
          setCount(Math.floor(current));
        }
      }, duration / steps);

      return () => clearInterval(counter);
    }, delay);

    return () => clearTimeout(timer);
  }, [isVisible, number, delay]);

  return (
    <div ref={ref} className="text-center">
      <div className="font-stat text-4xl md:text-5xl text-electric-cyan">
        {count}
        {suffix}
      </div>
      <div className="font-body text-xs uppercase tracking-widest text-white mt-2">
        {label}
      </div>
    </div>
  );
};

export default StatCard;
