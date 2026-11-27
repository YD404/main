import React, { useState } from 'react';
import Box from '@mui/material/Box';
import ButtonBase from '@mui/material/ButtonBase';
import Collapse from '@mui/material/Collapse';
import Stack from '@mui/material/Stack';
import Typography from '@mui/material/Typography';
import ExpandMoreIcon from '@mui/icons-material/ExpandMore';
import Timeline from '@mui/lab/Timeline';
import TimelineItem, { timelineItemClasses } from '@mui/lab/TimelineItem';
import TimelineSeparator from '@mui/lab/TimelineSeparator';
import TimelineConnector from '@mui/lab/TimelineConnector';
import TimelineContent from '@mui/lab/TimelineContent';
import TimelineDot from '@mui/lab/TimelineDot';
import type { SxProps, Theme } from '@mui/material/styles';
import MuiShell, { type BaseViewProps } from './MuiShell';
import PagePaper from './PagePaper';
import Reveal from './Reveal';
import { MONO_FONT_FAMILY } from '../theme/theme';

function toSxArray(sx?: SxProps<Theme>) {
  return Array.isArray(sx) ? sx : sx ? [sx] : [];
}

export interface TimelineEntryProps {
  variant?: 'filled' | 'outlined';
  showConnector?: boolean;
  minHeight?: number;
  dotSx?: SxProps<Theme>;
  contentSx?: SxProps<Theme>;
  children: React.ReactNode;
}

/**
 * ログ・影響作品で共通利用するタイムライン項目行。
 */
export function TimelineEntry({
  variant = 'filled',
  showConnector = true,
  minHeight = 36,
  dotSx,
  contentSx,
  children,
}: TimelineEntryProps) {
  return (
    <TimelineItem sx={{ minHeight }}>
      <TimelineSeparator>
        <TimelineDot
          variant={variant}
          color="primary"
          sx={[{ my: 1.15, p: 0.35 }, ...toSxArray(dotSx)]}
        />
        {showConnector && <TimelineConnector sx={{ bgcolor: 'divider' }} />}
      </TimelineSeparator>
      <TimelineContent sx={[{ py: 0.5, pr: 0 }, ...toSxArray(contentSx)]}>
        {children}
      </TimelineContent>
    </TimelineItem>
  );
}

interface YearlyTimelineViewProps<T extends { year: number }> extends BaseViewProps {
  pageTitle: string;
  years: T[];
  renderYearItems: (group: T) => React.ReactNode;
}

/**
 * 年ごとの折りたたみ見出しと左寄せタイムラインを持つ共通ビューベース。
 */
export default function YearlyTimelineView<T extends { year: number }>({
  pageTitle,
  homeHref,
  navItems,
  currentPath,
  years,
  renderYearItems,
}: YearlyTimelineViewProps<T>) {
  const [openYears, setOpenYears] = useState<Record<number, boolean>>(() =>
    Object.fromEntries(years.map((g) => [g.year, true]))
  );

  const toggleYear = (year: number) => {
    setOpenYears((prev) => ({ ...prev, [year]: !prev[year] }));
  };

  return (
    <MuiShell
      pageTitle={pageTitle}
      homeHref={homeHref}
      navItems={navItems}
      currentPath={currentPath}
    >
      <PagePaper>
        <Stack spacing={3}>
          {years.map((group, idx) => {
            const isOpen = openYears[group.year] ?? true;
            return (
              <Reveal key={group.year} mode={idx === 0 ? 'mount' : 'inView'} y={18} duration={500}>
                <Box>
                  <ButtonBase
                    onClick={() => toggleYear(group.year)}
                    aria-expanded={isOpen}
                    sx={{
                      width: '100%',
                      display: 'flex',
                      justifyContent: 'space-between',
                      alignItems: 'center',
                      py: 0.75,
                      px: 1,
                      mx: -1,
                      borderRadius: 1,
                      textAlign: 'left',
                      '&:hover': { bgcolor: 'action.hover' },
                    }}
                  >
                    <Typography
                      variant="h6"
                      component="h2"
                      sx={{ fontFamily: MONO_FONT_FAMILY }}
                    >
                      {group.year}年
                    </Typography>
                    <ExpandMoreIcon
                      sx={{
                        color: 'text.secondary',
                        transition: 'transform 0.2s',
                        transform: isOpen ? 'rotate(180deg)' : 'rotate(0deg)',
                      }}
                    />
                  </ButtonBase>

                  <Collapse in={isOpen}>
                    <Timeline
                      sx={{
                        p: 0,
                        mt: 1,
                        mb: 0,
                        [`& .${timelineItemClasses.root}:before`]: {
                          flex: 0,
                          padding: 0,
                        },
                      }}
                    >
                      {renderYearItems(group)}
                    </Timeline>
                  </Collapse>
                </Box>
              </Reveal>
            );
          })}
        </Stack>
      </PagePaper>
    </MuiShell>
  );
}
