import React from 'react';
import Box from '@mui/material/Box';
import Card from '@mui/material/Card';
import CardContent from '@mui/material/CardContent';
import Chip from '@mui/material/Chip';
import Grid from '@mui/material/Grid';
import Stack from '@mui/material/Stack';
import Typography from '@mui/material/Typography';
import AutoAwesomeIcon from '@mui/icons-material/AutoAwesome';
import ScienceIcon from '@mui/icons-material/Science';
import type { BaseViewProps } from '../MuiShell';
import Reveal from '../Reveal';
import YearlyTimelineView, { TimelineEntry } from '../YearlyTimelineView';
import type { LifeVideoYearGroup } from '../../utils/csv';

interface LifeVideoViewProps extends BaseViewProps {
  years: LifeVideoYearGroup[];
}

function VideoEmbed({ src, title }: { src: string; title: string }) {
  return (
    <Box
      sx={{
        position: 'relative',
        width: '100%',
        pt: '56.25%',
        borderRadius: 1,
        overflow: 'hidden',
        border: 1,
        borderColor: 'divider',
        bgcolor: 'action.hover',
      }}
    >
      <Box
        component="iframe"
        src={src}
        title={title}
        referrerPolicy="strict-origin-when-cross-origin"
        allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
        allowFullScreen
        sx={{
          position: 'absolute',
          inset: 0,
          width: '100%',
          height: '100%',
          border: 0,
        }}
      />
    </Box>
  );
}

export default function LifeVideoView({
  homeHref,
  navItems,
  currentPath,
  years,
}: LifeVideoViewProps) {
  return (
    <YearlyTimelineView
      pageTitle="人生に影響を与えた作品"
      homeHref={homeHref}
      navItems={navItems}
      currentPath={currentPath}
      years={years}
      renderYearItems={(group) =>
        group.items.map((item, idx) => (
          <TimelineEntry
            key={`${group.year}-${idx}`}
            showConnector={idx < group.items.length - 1}
            dotSx={{ my: 2 }}
            contentSx={{ py: 1 }}
          >
            <Reveal
              mode="inView"
              y={20}
              duration={500}
              delay={(idx % 2) * 60}
              interactive="subtle"
            >
              <Card variant="outlined">
                <CardContent>
                  <Stack spacing={1.5}>
                    <Stack
                      direction="row"
                      spacing={2}
                      useFlexGap
                      sx={{
                        justifyContent: 'space-between',
                        alignItems: 'flex-start',
                        flexWrap: 'wrap',
                      }}
                    >
                      <Typography variant="subtitle1" sx={{ fontWeight: 600 }}>
                        {item.title}
                      </Typography>
                      <Chip
                        size="small"
                        variant="outlined"
                        color="primary"
                        icon={
                          item.category === '創作' ? (
                            <AutoAwesomeIcon />
                          ) : (
                            <ScienceIcon />
                          )
                        }
                        label={item.category}
                      />
                    </Stack>

                    <Typography variant="body2" color="text.secondary">
                      {item.description}
                    </Typography>

                    {item.urls.length > 0 && (
                      <Grid container spacing={2} sx={{ pt: 0.5, width: '100%' }}>
                        {item.urls.map((url) => (
                          <Grid
                            key={url}
                            size={{ xs: 12, md: item.urls.length > 1 ? 6 : 12 }}
                          >
                            <VideoEmbed src={url} title={item.title} />
                          </Grid>
                        ))}
                      </Grid>
                    )}
                  </Stack>
                </CardContent>
              </Card>
            </Reveal>
          </TimelineEntry>
        ))
      }
    />
  );
}
