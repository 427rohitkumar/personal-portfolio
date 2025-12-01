"use client";
import { useEffect, useState, useRef } from "react";

const Counter = ({ target, duration, label, shouldStart }) => {
  const [value, setValue] = useState(0);

  useEffect(() => {
    if (!shouldStart) return; // do NOT start animation until visible

    let start = 0;
    const end = target;
    const totalDuration = duration * 1000;
    const increment = end / (totalDuration / 16);

    const animate = () => {
      start += increment;
      if (start < end) {
        setValue(Math.floor(start));
        requestAnimationFrame(animate);
      } else {
        setValue(end);
      }
    };

    requestAnimationFrame(animate);
  }, [shouldStart]);

  return (
    <div className="flex flex-col items-center gap-2">
      <span className="text-4xl font-bold text-white tracking-wide">
        {value}+
      </span>
      <span className="text-[#9A9A9A] text-sm">{label}</span>
    </div>
  );
};

export default function StatsSection() {
  const sectionRef = useRef(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setVisible(true);
        }
      },
      { threshold: 0.3 } // 30% visible then trigger
    );

    if (sectionRef.current) {
      observer.observe(sectionRef.current);
    }

    return () => observer.disconnect();
  }, []);

  return (
    <section ref={sectionRef} className="w-full py-16 bg-[#1b1f24] px-4">
      <div className="max-w-6xl mx-auto grid grid-cols-2 md:grid-cols-4 gap-10 text-center">

        <div className="bg-[#232b35] rounded-xl py-10 shadow-lg">
          <Counter
            label="Projects Completed"
            target={15}
            duration={2}
            shouldStart={visible}
          />
        </div>

        <div className="bg-[#232b35] rounded-xl py-10 shadow-lg">
          <Counter
            label="Hours Coded"
            target={1200}
            duration={2}
            shouldStart={visible}
          />
        </div>

        <div className="bg-[#232b35] rounded-xl py-10 shadow-lg">
          <Counter
            label="Technologies Worked"
            target={12}
            duration={2}
            shouldStart={visible}
          />
        </div>

        <div className="bg-[#232b35] rounded-xl py-10 shadow-lg">
          <Counter
            label="Years of Experience"
            target={3}
            duration={2}
            shouldStart={visible}
          />
        </div>

      </div>
    </section>
  );
}
