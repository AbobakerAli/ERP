import React from 'react';

const motionProps = new Set([
  'animate',
  'exit',
  'initial',
  'layout',
  'transition',
  'variants',
  'viewport',
  'whileHover',
  'whileInView',
  'whileTap',
]);

const supportsDom = typeof window !== 'undefined' && typeof document !== 'undefined';

function stripMotionProps(props) {
  const cleanProps = {};

  Object.entries(props).forEach(([key, value]) => {
    if (!motionProps.has(key)) {
      cleanProps[key] = value;
    }
  });

  return cleanProps;
}

function toSeconds(value, fallback = 0.55) {
  return typeof value === 'number' ? `${value}s` : `${fallback}s`;
}

function toTransform(value = {}) {
  const transforms = [];

  if (typeof value.x === 'number') transforms.push(`translateX(${value.x}px)`);
  if (typeof value.y === 'number') transforms.push(`translateY(${value.y}px)`);
  if (typeof value.scale === 'number') transforms.push(`scale(${value.scale})`);

  return transforms.join(' ');
}

function mergeRefs(...refs) {
  return (node) => {
    refs.forEach((ref) => {
      if (!ref) return;
      if (typeof ref === 'function') {
        ref(node);
      } else {
        ref.current = node;
      }
    });
  };
}

function useMotionVisibility({ animate, whileInView, viewport }) {
  const nodeRef = React.useRef(null);
  const shouldRevealOnScroll = Boolean(whileInView);
  const shouldAnimateOnMount = Boolean(animate) && !shouldRevealOnScroll;
  const [visible, setVisible] = React.useState(!shouldRevealOnScroll && !shouldAnimateOnMount);

  React.useEffect(() => {
    if (!supportsDom) return undefined;

    const reduceMotion = window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;

    if (reduceMotion) {
      setVisible(true);
      return undefined;
    }

    if (shouldAnimateOnMount) {
      const frame = window.requestAnimationFrame(() => setVisible(true));
      return () => window.cancelAnimationFrame(frame);
    }

    if (!shouldRevealOnScroll || !nodeRef.current) {
      return undefined;
    }

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return;
        setVisible(true);

        if (viewport?.once !== false) {
          observer.disconnect();
        }
      },
      {
        rootMargin: viewport?.margin || '0px 0px -12% 0px',
        threshold: viewport?.amount || 0.16,
      }
    );

    observer.observe(nodeRef.current);
    return () => observer.disconnect();
  }, [shouldAnimateOnMount, shouldRevealOnScroll, viewport]);

  return [nodeRef, visible];
}

const elementCache = new Map();

export const motion = new Proxy({}, {
  get: (_, tag) => {
    if (elementCache.has(tag)) {
      return elementCache.get(tag);
    }

    const MotionElement = React.forwardRef(({
      animate,
      children,
      className = '',
      initial,
      style,
      transition,
      viewport,
      whileInView,
      ...props
    }, ref) => {
      const [nodeRef, visible] = useMotionVisibility({ animate, whileInView, viewport });
      const hasMotion = Boolean(initial || animate || whileInView);
      const isLoopingY = Array.isArray(animate?.y) && transition?.repeat === Infinity;
      const initialTransform = toTransform(initial);
      const targetTransform = toTransform(whileInView || animate);
      const transitionStyle = hasMotion
        ? {
            '--motion-duration': toSeconds(transition?.duration),
            '--motion-delay': toSeconds(transition?.delay, 0),
            '--motion-initial-opacity': initial?.opacity ?? 1,
            '--motion-target-opacity': (whileInView || animate)?.opacity ?? 1,
            '--motion-initial-transform': initialTransform || 'none',
            '--motion-target-transform': targetTransform || 'none',
          }
        : {};

      return React.createElement(
        tag,
        {
          ...stripMotionProps(props),
          className: [
            className,
            hasMotion ? 'motion-reveal' : '',
            visible ? 'is-visible' : '',
            isLoopingY ? 'motion-float' : '',
          ].filter(Boolean).join(' '),
          ref: mergeRefs(ref, nodeRef),
          style: { ...transitionStyle, ...style },
        },
        children
      );
    });

    MotionElement.displayName = `StaticMotion.${String(tag)}`;
    elementCache.set(tag, MotionElement);
    return MotionElement;
  },
});

export const AnimatePresence = ({ children }) => <>{children}</>;
