import { useEffect, RefObject } from 'react';
import gsap from 'gsap';

const diamondConfigs = [
  { id: '#headshot_diamond', delay: 0 },
  { id: '#magenta_diamond', delay: 1 },
  { id: '#outline_diamond', delay: 0.8 },
  { id: '#outline_diamond1', delay: 0.8 },
  { id: '#blue_diamond', delay: 0.6 },
  { id: '#green_diamond', delay: 1.2 },
  { id: '#pink_diamond', delay: 0.4 },
  { id: '#purple_diamond', delay: 0.2 },
];

const parseMatrix = (transform: string | null): number[] | null => {
  const match = transform?.match(/matrix\((.*?)\)/);
  return match ? match[1].split(',').map(v => parseFloat(v.trim())) : null;
};

const animateOtherDiamond = (
  element: Element,
  values: number[],
  originalY: number,
  delay: number
) => {
  element.setAttribute('opacity', '0');
  element.setAttribute('transform', 
    `matrix(${values[0]},${values[1]},${values[2]},${values[3]},${values[4]},${originalY + 50})`
  );
  
  gsap.to({ yOffset: 30, opacity: 0 }, {
    yOffset: 0,
    opacity: 1,
    duration: 1.3,
    delay,
    ease: "power1.out",
    onUpdate: function() {
      element.setAttribute('opacity', this.targets()[0].opacity.toString());
      element.setAttribute('transform',
        `matrix(${values[0]},${values[1]},${values[2]},${values[3]},${values[4]},${originalY + this.targets()[0].yOffset})`
      );
    },
  });
};

export const useAnimateDiamonds = (containerRef: RefObject<HTMLDivElement | null>) => {
  useEffect(() => {
    const objectElement = containerRef.current?.querySelector('object');

    if (!objectElement) return;

    const animateDiamonds = () => {
      const svgDocument = objectElement.contentDocument;
      const svgRoot = svgDocument?.querySelector('svg') as SVGSVGElement | null;

      if (svgRoot) {
        svgRoot.style.overflow = 'visible';
        svgRoot.setAttribute('overflow', 'visible');
      }
      
      if (svgDocument) {
        const ctx = gsap.context(() => {
          diamondConfigs.forEach(({ id, delay }) => {
            const element = svgDocument.querySelector(id);
            if (!element) return;
            
            const transform = element.getAttribute('transform');
            const values = parseMatrix(transform);
            if (!values) return;

            const originalY = values[5];
            animateOtherDiamond(element, values, originalY, delay);
          });
        });

        (objectElement as any)._gsapCtx = ctx;
      }
    };

    const handleLoad = () => {
      animateDiamonds();
    };

    objectElement.addEventListener('load', handleLoad);

    setTimeout(() => {
      if (objectElement.contentDocument) {
        animateDiamonds();
      }
    }, 100);

    return () => {
      objectElement.removeEventListener('load', handleLoad);
      const savedCtx = (objectElement as any)._gsapCtx;
      if (savedCtx) savedCtx.revert();
    };
  }, [containerRef]);
};
