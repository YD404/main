import React from 'react';
import Stack from '@mui/material/Stack';
import Typography from '@mui/material/Typography';
import Grid from '@mui/material/Grid';
import SvgIcon from '@mui/material/SvgIcon';
import TvIcon from '@mui/icons-material/Tv';
import LocalMoviesIcon from '@mui/icons-material/LocalMovies';
import MenuBookIcon from '@mui/icons-material/MenuBook';
import MusicNoteIcon from '@mui/icons-material/MusicNote';
import ActionCard from '../ActionCard';
import MuiShell, { type BaseViewProps } from '../MuiShell';
import PagePaper from '../PagePaper';
import type { ResolvedSvgIcon } from '../../utils/icons';

export interface ResolvedLinkItem {
  name: string;
  url: string;
  note?: string;
  iconKey: string | null;
  svg: ResolvedSvgIcon | null;
}

export interface ResolvedLinkCategory {
  category: string;
  links: ResolvedLinkItem[];
}

interface LinksViewProps extends BaseViewProps {
  categories: ResolvedLinkCategory[];
}

function renderIcon(item: ResolvedLinkItem) {
  if (item.svg) {
    return (
      <SvgIcon
        viewBox={item.svg.viewBox}
        sx={{ color: 'text.secondary', flexShrink: 0 }}
      >
        <g dangerouslySetInnerHTML={{ __html: item.svg.body }} />
      </SvgIcon>
    );
  }
  switch (item.iconKey) {
    case 'lucide:tv':
      return <TvIcon sx={{ color: 'text.secondary', flexShrink: 0 }} />;
    case 'lucide:film':
      return <LocalMoviesIcon sx={{ color: 'text.secondary', flexShrink: 0 }} />;
    case 'lucide:book-open':
      return <MenuBookIcon sx={{ color: 'text.secondary', flexShrink: 0 }} />;
    case 'lucide:music':
      return <MusicNoteIcon sx={{ color: 'text.secondary', flexShrink: 0 }} />;
    default:
      return null;
  }
}

export default function LinksView({
  homeHref,
  navItems,
  currentPath,
  categories,
}: LinksViewProps) {
  return (
    <MuiShell
      pageTitle="Links"
      homeHref={homeHref}
      navItems={navItems}
      currentPath={currentPath}
    >
      <Stack spacing={3}>
        {categories.map((group, catIdx) => (
          <PagePaper
            key={group.category}
            mode={catIdx === 0 ? 'mount' : 'inView'}
            y={18}
            sx={{ p: 3 }}
          >
            <Typography variant="h6" component="h2" gutterBottom sx={{ mb: 2 }}>
              {group.category}
            </Typography>
            <Grid container spacing={1.5}>
              {group.links.map((item, idx) => {
                const icon = renderIcon(item);
                return (
                  <Grid key={`${item.name}-${item.url}`} size={{ xs: 12, sm: 6 }}>
                    <ActionCard
                      href={item.url}
                      external
                      revealDelay={(idx % 2) * 70}
                      contentSx={{ py: 1.75, '&:last-child': { pb: 1.75 } }}
                    >
                      <Stack direction="row" spacing={1.5} sx={{ alignItems: 'center' }}>
                        {icon}
                        <Typography variant="body1" noWrap>
                          {item.name}
                          {item.note && (
                            <Typography
                              component="span"
                              variant="caption"
                              color="text.secondary"
                              sx={{ ml: 1 }}
                            >
                              ({item.note})
                            </Typography>
                          )}
                        </Typography>
                      </Stack>
                    </ActionCard>
                  </Grid>
                );
              })}
            </Grid>
          </PagePaper>
        ))}
      </Stack>
    </MuiShell>
  );
}
