import { useState, useEffect } from 'react';
import { useScrollAnimation } from '../hooks/useScrollAnimation';

export default function AnimatedCounter({ end, duration = 2000, suffix = '' }) {
  const [ref, isVisible] = useScrollAnimation(0.5);
  const [count, setCount] = useState(0);

  useEffect(() => {
    if (!isVisible) return;

    const endNum = typeof end === 'string' ? parseInt(end.replace(/\D/g, '')) : end;
    const startTime = Date.now();
    const endTime = startTime + duration;

    const updateCount = () => {
      const now = Date.now();
      const remaining = Math.max(0, endTime - now);
      const progress = 1 - remaining / duration;

      if (progress < 1) {
        setCount(Math.floor(progress * endNum));
        requestAnimationFrame(updateCount);
      } else {
        setCount(endNum);
      }
    };

    requestAnimationFrame(updateCount);
  }, [isVisible, end, duration]);

  const formatNumber = (num) => {
    if (num >= 1000000) {
      return `${(num / 1000000).toFixed(1)}M`;
    }
    if (num >= 1000) {
      return `${Math.floor(num / 1000)}`;
    }
    return num;
  };

  return (
    <span ref={ref}>
      {formatNumber(count)}{suffix}
    </span>
  );
}
