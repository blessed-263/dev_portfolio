import { animate, useMotionValue, useMotionValueEvent } from "motion/react";
import { useEffect, useState } from "react";

type CountUpProps = {
  value: number;
  className?: string;
  pad?: number;
};

function format(value: number, pad: number) {
  return String(Math.round(value)).padStart(pad, "0");
}

export function CountUp({ value, className = "", pad = 2 }: CountUpProps) {
  const motionValue = useMotionValue(0);
  const [display, setDisplay] = useState(() => format(0, pad));

  useMotionValueEvent(motionValue, "change", (latest) => {
    setDisplay(format(latest, pad));
  });

  useEffect(() => {
    const controls = animate(motionValue, value, {
      duration: 0.9,
      ease: [0.22, 1, 0.36, 1],
    });
    return controls.stop;
  }, [motionValue, value]);

  return <span className={className}>{display}</span>;
}
