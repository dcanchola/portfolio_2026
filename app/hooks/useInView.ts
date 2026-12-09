// Returns whether the ref'd element is in view. By default it stays true after the first time
// (once: true); pass once: false to keep tracking as it enters and leaves.
import { RefObject, useEffect, useState } from 'react';

type UseInViewOptions = {
  threshold?: number,
  rootMargin?: string,
  once?: boolean,
  initialInView?: boolean,
}

export const useInView = (
  ref: RefObject<HTMLElement | null>,
  { threshold = 0.15, rootMargin = '0px', once = true, initialInView = false }: UseInViewOptions = {}
) => {
  const [inView, setInView] = useState(initialInView);

  useEffect(() => {
    const element = ref.current;
    if (!element) return;

    const observer = new IntersectionObserver(([entry]) => {
      setInView(entry.isIntersecting);
      if (once && entry.isIntersecting) observer.disconnect();
    }, { threshold, rootMargin });

    observer.observe(element);

    return () => observer.disconnect();
  }, [ref, threshold, rootMargin, once]);

  return inView;
};
