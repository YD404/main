import React from 'react';
import Typography from '@mui/material/Typography';
import Grid from '@mui/material/Grid';
import ActionCard from '../ActionCard';
import MuiShell, { type BaseViewProps, type NavLink } from '../MuiShell';
import PagePaper from '../PagePaper';

interface HomeViewProps extends BaseViewProps {
  sitemap: NavLink[];
}

export default function HomeView({
  homeHref,
  navItems,
  currentPath,
  sitemap,
}: HomeViewProps) {
  return (
    <MuiShell
      homeHref={homeHref}
      navItems={navItems}
      currentPath={currentPath}
      showPageTitle={false}
    >
      <PagePaper sx={{ p: 3 }}>
        <Typography variant="h6" component="h1" gutterBottom sx={{ mb: 2 }}>
          サイトマップ
        </Typography>
        <Grid container spacing={2}>
          {sitemap.map((item, idx) => (
            <Grid key={item.href} size={{ xs: 12, sm: 6 }}>
              <ActionCard href={item.href} revealDelay={(idx % 2) * 70}>
                <Typography variant="subtitle1" sx={{ fontWeight: 500 }}>
                  {item.label}
                </Typography>
              </ActionCard>
            </Grid>
          ))}
        </Grid>
      </PagePaper>
    </MuiShell>
  );
}
