import React, { useEffect, useRef, useState } from 'react';
import Box from '@mui/material/Box';
import type { SxProps, Theme } from '@mui/material/styles';

export const ARGO_EASE = 'cubic-bezier(0.22, 1, 0.36, 1)';

export interface RevealProps {
  children: React.ReactNode;
  mode?: 'mount' | 'inView';
  y?: number;
  duration?: number;
  delay?: number;
  interactive?: false | 'card' | 'subtle';
  sx?: SxProps<Theme>;
}

/**
 * ARGO サイトの出現・ホバーモーションを MUI Box で再現する共通ラッパー。
 */
export default function Reveal({
  children,
  mode = 'inView',
  y = 18,
  duration = 550,
  delay = 0,
  interactive = false,
  sx,
}: RevealProps) {
  const ref = useRef<HTMLDivElement | null>(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const prefersReducedMotion =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    if (prefersReducedMotion) {
      setVisible(true);
      return;
    }

    if (mode === 'mount' || typeof IntersectionObserver === 'undefined') {
      let frame2 = 0;
      const frame1 = requestAnimationFrame(() => {
        frame2 = requestAnimationFrame(() => setVisible(true));
      });
      return () => {
        cancelAnimationFrame(frame1);
        cancelAnimationFrame(frame2);
      };
    }

    const node = ref.current;
    if (!node) {
      return;
    }

    let frameId = 0;
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries.some((entry) => entry.isIntersecting)) {
          frameId = requestAnimationFrame(() => setVisible(true));
          observer.disconnect();
        }
      },
      { threshold: 0.01 }
    );

    observer.observe(node);

    return () => {
      cancelAnimationFrame(frameId);
      observer.disconnect();
    };
  }, [mode]);

  const interactiveSx: SxProps<Theme> | undefined = interactive
    ? {
        height: '100%',
        transition: `transform 220ms ${ARGO_EASE}`,
        '&:hover': {
          transform: interactive === 'card' ? 'translateY(-4px) scale(1.02)' : 'translateY(-2px)',
          '& > .MuiPaper-root': {
            borderColor: 'primary.main',
          },
        },
        ...(interactive === 'card' && {
          '&:active': {
            transform: 'scale(0.98)',
            transitionDuration: '100ms',
          },
        }),
        '& > .MuiPaper-root': {
          transition: `border-color 220ms ${ARGO_EASE}, box-shadow 220ms ${ARGO_EASE}`,
        },
        '@media (prefers-reduced-motion: reduce)': {
          transition: 'none',
          '&:hover': { transform: 'none' },
          '&:active': { transform: 'none' },
        },
      }
    : undefined;

  return (
    <Box
      ref={ref}
      sx={[
        {
          opacity: visible ? 1 : 0,
          transform: visible ? 'translateY(0)' : `translateY(${y}px)`,
          transition: `opacity ${duration}ms ${ARGO_EASE} ${delay}ms, transform ${duration}ms ${ARGO_EASE} ${delay}ms`,
          willChange: visible ? 'auto' : 'opacity, transform',
          '@media (prefers-reduced-motion: reduce)': {
            opacity: 1,
            transform: 'none',
            transition: 'none',
          },
        },
        ...(Array.isArray(sx) ? sx : sx ? [sx] : []),
      ]}
    >
      {interactive ? <Box sx={interactiveSx}>{children}</Box> : children}
    </Box>
  );
}
