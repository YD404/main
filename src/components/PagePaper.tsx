import React from 'react';
import Paper from '@mui/material/Paper';
import type { SxProps, Theme } from '@mui/material/styles';
import Reveal, { type RevealProps } from './Reveal';

interface PagePaperProps {
  children: React.ReactNode;
  mode?: RevealProps['mode'];
  y?: number;
  duration?: number;
  sx?: SxProps<Theme>;
}

/**
 * 各ページ・セクションで共通利用するアニメーション付き Paper コンテナ。
 */
export default function PagePaper({
  children,
  mode = 'mount',
  y = 16,
  duration = 550,
  sx,
}: PagePaperProps) {
  return (
    <Reveal mode={mode} y={y} duration={duration}>
      <Paper sx={[{ p: { xs: 2.5, sm: 4 } }, ...(Array.isArray(sx) ? sx : sx ? [sx] : [])]}>
        {children}
      </Paper>
    </Reveal>
  );
}
