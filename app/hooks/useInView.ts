import { RefObject, useEffect, useState } from 'react';

export const useInView = (ref: RefObject<HTMLElement | null>, threshold = 0.15) => {
  const [inView, setInView] = useState(false);

  useEffect(() => {
    const element = ref.current;
    if (!element) return;

    const observer = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) {
        setInView(true);
        observer.disconnect();
      }
    }, { threshold });

    observer.observe(element);

    return () => observer.disconnect();
  }, [ref, threshold]);

  return inView;
};
