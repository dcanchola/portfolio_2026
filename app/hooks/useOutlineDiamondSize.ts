import { RefObject, useEffect, useState } from 'react';

type OutlineSize = {
  width: number;
  height: number;
};

const FALLBACK_SIZE: OutlineSize = { width: 180, height: 180 };
const DEFAULT_RATIO: OutlineSize = { width: 0.32, height: 0.26 };

const getBlueDiamondRatio = (svgText: string): OutlineSize | null => {
  const tempContainer = document.createElement('div');
  tempContainer.style.position = 'absolute';
  tempContainer.style.left = '-9999px';
  tempContainer.style.top = '0';
  tempContainer.style.visibility = 'hidden';
  tempContainer.innerHTML = svgText;
  document.body.appendChild(tempContainer);

  try {
    const tempSvg = tempContainer.querySelector('svg') as SVGSVGElement | null;
    const tempBlueDiamond = tempSvg?.querySelector('#aqua_diamond') as SVGGraphicsElement | null;

    if (!tempSvg || !tempBlueDiamond) return null;

    const viewBoxParts = tempSvg.getAttribute('viewBox')?.trim().split(/\s+/);
    const viewBoxWidth = viewBoxParts?.[2] ? Number(viewBoxParts[2]) : 3485;
    const viewBoxHeight = viewBoxParts?.[3] ? Number(viewBoxParts[3]) : 2746;

    tempSvg.style.width = `${viewBoxWidth}px`;
    tempSvg.style.height = `${viewBoxHeight}px`;

    const svgRect = tempSvg.getBoundingClientRect();
    const blueRect = tempBlueDiamond.getBoundingClientRect();

    if (svgRect.width <= 0 || svgRect.height <= 0 || blueRect.width <= 0 || blueRect.height <= 0) {
      return null;
    }

    return {
      width: blueRect.width / svgRect.width,
      height: blueRect.height / svgRect.height,
    };
  } finally {
    tempContainer.remove();
  }
};

export const useOutlineDiamondSize = (containerRef: RefObject<HTMLDivElement | null>): OutlineSize => {
  const [outlineSize, setOutlineSize] = useState<OutlineSize>(FALLBACK_SIZE);

  useEffect(() => {
    const heroContainer = containerRef.current;
    const heroImage = heroContainer?.querySelector('img') as HTMLImageElement | null;

    if (!heroContainer || !heroImage) return;

    let blueDiamondRatio = DEFAULT_RATIO;

    const updateOutlineSize = () => {
      const imageRect = heroImage.getBoundingClientRect();

      if (imageRect.width <= 0 || imageRect.height <= 0) {
        setOutlineSize(FALLBACK_SIZE);
        return;
      }

      setOutlineSize({
        width: imageRect.width * blueDiamondRatio.width,
        height: imageRect.height * blueDiamondRatio.height,
      });
    };

    const loadBlueDiamondRatio = async () => {
      try {
        const response = await fetch('/hero_image_small.svg');
        const svgText = await response.text();
        const measuredRatio = getBlueDiamondRatio(svgText);
        if (measuredRatio) blueDiamondRatio = measuredRatio;
      } catch {
        // Keep default ratio on fetch/parse failures.
      }

      updateOutlineSize();
    };

    const handleImageLoad = () => {
      updateOutlineSize();
    };

    const handleWindowResize = () => {
      updateOutlineSize();
    };

    heroImage.addEventListener('load', handleImageLoad);

    const resizeObserver = new ResizeObserver(() => {
      updateOutlineSize();
    });

    resizeObserver.observe(heroContainer);
    window.addEventListener('resize', handleWindowResize);

    loadBlueDiamondRatio();

    return () => {
      heroImage.removeEventListener('load', handleImageLoad);
      resizeObserver.disconnect();
      window.removeEventListener('resize', handleWindowResize);
    };
  }, [containerRef]);

  return outlineSize;
};