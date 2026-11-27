import React from 'react';
import Stack from '@mui/material/Stack';
import Typography from '@mui/material/Typography';
import type { BaseViewProps } from '../MuiShell';
import YearlyTimelineView, { TimelineEntry } from '../YearlyTimelineView';
import { MONO_FONT_FAMILY } from '../../theme/theme';
import type { TimelineYearGroup } from '../../utils/csv';

interface HistoryViewProps extends BaseViewProps {
  years: TimelineYearGroup[];
}

export default function HistoryView({
  homeHref,
  navItems,
  currentPath,
  years,
}: HistoryViewProps) {
  return (
    <YearlyTimelineView
      pageTitle="ログ"
      homeHref={homeHref}
      navItems={navItems}
      currentPath={currentPath}
      years={years}
      renderYearItems={(group) =>
        group.months.map((m, mIdx) => {
          const isLastMonth = mIdx === group.months.length - 1;
          return (
            <React.Fragment key={m.month}>
              <TimelineEntry
                variant="outlined"
                showConnector
                minHeight={32}
                dotSx={{ my: 0.9 }}
              >
                <Typography
                  variant="caption"
                  color="text.secondary"
                  sx={{
                    fontFamily: MONO_FONT_FAMILY,
                    fontWeight: 500,
                  }}
                >
                  {m.month}月
                </Typography>
              </TimelineEntry>

              {m.entries.map((entry, idx) => {
                const isLastEntry = isLastMonth && idx === m.entries.length - 1;
                return (
                  <TimelineEntry
                    key={`${m.month}-${idx}`}
                    showConnector={!isLastEntry}
                    minHeight={36}
                  >
                    <Stack
                      direction={{ xs: 'column', sm: 'row' }}
                      spacing={{ xs: 0.25, sm: 1.5 }}
                      sx={{ alignItems: { sm: 'baseline' } }}
                    >
                      {entry.day && (
                        <Typography
                          variant="caption"
                          color="text.secondary"
                          sx={{
                            fontFamily: MONO_FONT_FAMILY,
                            minWidth: { sm: 44 },
                            flexShrink: 0,
                          }}
                        >
                          {entry.day}
                        </Typography>
                      )}
                      <Typography
                        variant="body2"
                        component="div"
                        sx={{
                          '& p': {
                            m: 0,
                          },
                          '& p + p': {
                            mt: 0.5,
                          },
                          '& a': {
                            color: 'primary.main',
                            textDecoration: 'underline',
                          },
                        }}
                        dangerouslySetInnerHTML={{
                          __html: entry.content,
                        }}
                      />
                    </Stack>
                  </TimelineEntry>
                );
              })}
            </React.Fragment>
          );
        })
      }
    />
  );
}
