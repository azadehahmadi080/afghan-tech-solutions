import { useEffect, useState } from 'react';
import { useInView } from '../hooks/useInView';

function CountUp({ end, suffix = '', duration = 1800 }) {
  const numericEnd = parseInt(end, 10);
  const [ref, inView] = useInView({ threshold: 0.5, triggerOnce: true });
  const [count, setCount] = useState(0);

  useEffect(() => {
    if (!inView) return undefined;

    let start = 0;
    const startTime = performance.now();

    const tick = (now) => {
      const progress = Math.min((now - startTime) / duration, 1);
      const eased = 1 - (1 - progress) ** 3;
      start = Math.round(eased * numericEnd);
      setCount(start);
      if (progress < 1) requestAnimationFrame(tick);
    };

    const frame = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frame);
  }, [inView, numericEnd, duration]);

  return (
    <strong ref={ref}>
      {count}
      {suffix}
    </strong>
  );
}

export default CountUp;
