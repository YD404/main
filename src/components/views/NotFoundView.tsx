import React from 'react';
import Stack from '@mui/material/Stack';
import Typography from '@mui/material/Typography';
import Button from '@mui/material/Button';
import MuiShell, { type BaseViewProps } from '../MuiShell';
import PagePaper from '../PagePaper';
import { MONO_FONT_FAMILY } from '../../theme/theme';

export default function NotFoundView({
  homeHref,
  navItems,
  currentPath,
}: BaseViewProps) {
  return (
    <MuiShell
      pageTitle="404"
      homeHref={homeHref}
      navItems={navItems}
      currentPath={currentPath}
    >
      <PagePaper sx={{ p: 6, textAlign: 'center' }}>
        <Stack spacing={2} sx={{ alignItems: 'center' }}>
          <Typography variant="h3" sx={{ fontFamily: MONO_FONT_FAMILY }}>
            404
          </Typography>
          <Typography variant="body2" color="text.secondary">
            お探しのページは見つかりませんでした。
          </Typography>
          <Button component="a" href={homeHref} variant="outlined" size="small">
            トップへ戻る
          </Button>
        </Stack>
      </PagePaper>
    </MuiShell>
  );
}
