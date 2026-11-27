import React from 'react';
import Card from '@mui/material/Card';
import CardActionArea from '@mui/material/CardActionArea';
import CardContent from '@mui/material/CardContent';
import type { SxProps, Theme } from '@mui/material/styles';
import Reveal from './Reveal';

interface ActionCardProps {
  href: string;
  external?: boolean;
  revealDelay?: number;
  contentSx?: SxProps<Theme>;
  children: React.ReactNode;
}

/**
 * サイトマップやリンク集で共通利用するリンクカード。
 */
export default function ActionCard({
  href,
  external = false,
  revealDelay = 0,
  contentSx,
  children,
}: ActionCardProps) {
  return (
    <Reveal
      mode="inView"
      y={20}
      duration={480}
      delay={revealDelay}
      interactive="card"
      sx={{ height: '100%' }}
    >
      <Card variant="outlined" sx={{ height: '100%' }}>
        <CardActionArea
          component="a"
          href={href}
          {...(external ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
          sx={{ height: '100%' }}
        >
          <CardContent sx={contentSx}>{children}</CardContent>
        </CardActionArea>
      </Card>
    </Reveal>
  );
}
