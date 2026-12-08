import { useEffect, RefObject } from 'react';
import gsap from 'gsap';

const diamondConfigs = [
  { id: '#headshot_diamond', delay: 0 },
  { id: '#beige_diamond', delay: 1 },
  { id: '#silver_diamond', delay: 0.8 },
  { id: '#aqua_diamond', delay: 0.6 },
  { id: '#lavender_diamond', delay: 1.2 },
  { id: '#mauve_diamond', delay: 0.4 },
  { id: '#sky_diamond', delay: 0.2 },
];

const parseMatrix = (transform: string | null): number[] | null => {
  if (!transform) return [1, 0, 0, 1, 0, 0];
  const match = transform.match(/matrix\((.*?)\)/);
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

    let ctx: gsap.Context | null = null;
    // Original attributes, so cleanup can put the SVG back before a re-run
    const originals: { element: Element; transform: string | null; opacity: string | null }[] = [];

    const animateDiamonds = () => {
      const svgDocument = objectElement.contentDocument;
      const svgRoot = svgDocument?.querySelector('svg') as SVGSVGElement | null;

      // Before the SVG loads, contentDocument is an empty placeholder, and we only animate once
      if (!svgDocument || !svgRoot || ctx) return;

      svgRoot.style.overflow = 'visible';
      svgRoot.setAttribute('overflow', 'visible');

      ctx = gsap.context(() => {
        diamondConfigs.forEach(({ id, delay }) => {
          const element = svgDocument.querySelector(id);
          if (!element) return;

          const transform = element.getAttribute('transform');
          const values = parseMatrix(transform);
          if (!values) return;

          originals.push({ element, transform, opacity: element.getAttribute('opacity') });

          const originalY = values[5];
          animateOtherDiamond(element, values, originalY, delay);
        });
      });

      // The object is hidden in CSS until the diamonds are in their starting state
      objectElement.style.visibility = 'visible';
    };

    objectElement.addEventListener('load', animateDiamonds);
    // If the SVG finished loading before this effect ran, the load event won't fire again
    animateDiamonds();

    return () => {
      objectElement.removeEventListener('load', animateDiamonds);
      ctx?.revert();
      originals.forEach(({ element, transform, opacity }) => {
        if (transform === null) element.removeAttribute('transform');
        else element.setAttribute('transform', transform);
        if (opacity === null) element.removeAttribute('opacity');
        else element.setAttribute('opacity', opacity);
      });
      objectElement.style.visibility = '';
    };
  }, [containerRef]);
};
