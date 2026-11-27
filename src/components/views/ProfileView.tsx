import React, { useEffect, useState } from 'react';
import Paper from '@mui/material/Paper';
import Stack from '@mui/material/Stack';
import Box from '@mui/material/Box';
import Avatar from '@mui/material/Avatar';
import Typography from '@mui/material/Typography';
import Divider from '@mui/material/Divider';
import Table from '@mui/material/Table';
import TableBody from '@mui/material/TableBody';
import TableRow from '@mui/material/TableRow';
import TableCell from '@mui/material/TableCell';
import Grid from '@mui/material/Grid';
import Button from '@mui/material/Button';
import Link from '@mui/material/Link';
import Snackbar from '@mui/material/Snackbar';
import MuiShell, { type BaseViewProps } from '../MuiShell';
import PagePaper from '../PagePaper';
import Reveal from '../Reveal';
import { MONO_FONT_FAMILY } from '../../theme/theme';

interface ProfileData {
  name: string;
  handle: string;
  icon: string;
  birthDate: string;
  bio: string;
  likes: string[];
  activities: string[];
  briefHistory: { date: string; event: string }[];
  brandColors: { hex: string; rgb: string }[];
}

interface ProfileViewProps extends BaseViewProps {
  historyHref: string;
  profile: ProfileData;
}

export default function ProfileView({
  homeHref,
  navItems,
  currentPath,
  historyHref,
  profile,
}: ProfileViewProps) {
  const [birthYear, birthMonth, birthDay] = profile.birthDate.split('-').map(Number);
  const [age, setAge] = useState<string>('--');
  const [copiedText, setCopiedText] = useState<string | null>(null);

  useEffect(() => {
    const today = new Date();
    let calc = today.getFullYear() - birthYear;
    const monthDiff = today.getMonth() + 1 - birthMonth;
    if (monthDiff < 0 || (monthDiff === 0 && today.getDate() < birthDay)) {
      calc--;
    }
    setAge(String(calc));
  }, [birthYear, birthMonth, birthDay]);

  const handleCopy = async (value: string) => {
    try {
      await navigator.clipboard.writeText(value);
      setCopiedText(value);
    } catch {
      // clipboard unavailable
    }
  };

  return (
    <MuiShell
      pageTitle="プロフィール"
      homeHref={homeHref}
      navItems={navItems}
      currentPath={currentPath}
    >
      <PagePaper>
        <Stack spacing={3}>
          <Stack
            direction={{ xs: 'column', sm: 'row' }}
            spacing={3}
            sx={{ alignItems: 'center' }}
          >
            <Avatar
              src={profile.icon}
              alt={`${profile.name} のアイコン`}
              variant="rounded"
              sx={{ width: 120, height: 120, border: 1, borderColor: 'divider' }}
            />
            <Stack spacing={0.5} sx={{ textAlign: { xs: 'center', sm: 'left' } }}>
              <Typography variant="h5" component="h2">
                {profile.name}
              </Typography>
              <Typography variant="body2" color="text.secondary">
                {profile.handle} / {birthYear}年生まれ ({age}歳)
              </Typography>
              <Typography variant="body1" sx={{ pt: 1 }}>
                {profile.bio}
              </Typography>
            </Stack>
          </Stack>

          <Divider />

          <Box>
            <Typography variant="subtitle2" color="text.secondary" gutterBottom>
              好きなこと
            </Typography>
            <Typography variant="body1">{profile.likes.join(' / ')}</Typography>
          </Box>

          <Box>
            <Typography variant="subtitle2" color="text.secondary" gutterBottom>
              やっていること
            </Typography>
            <Typography variant="body1">{profile.activities.join(' / ')}</Typography>
          </Box>

          <Reveal mode="inView" y={18} duration={500}>
            <Box>
              <Typography variant="subtitle2" color="text.secondary" gutterBottom sx={{ mb: 1 }}>
                略歴
              </Typography>
              <Table size="small">
                <TableBody>
                  {profile.briefHistory.map((row) => (
                    <TableRow key={row.date} sx={{ '&:last-child td, &:last-child th': { border: 0 } }}>
                      <TableCell
                        component="th"
                        scope="row"
                        sx={{
                          pl: 0,
                          width: 120,
                          whiteSpace: 'nowrap',
                          fontFamily: MONO_FONT_FAMILY,
                          color: 'text.secondary',
                        }}
                      >
                        {row.date}
                      </TableCell>
                      <TableCell>{row.event}</TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
              <Box sx={{ mt: 1.5, display: 'flex', justifyContent: 'flex-end' }}>
                <Link
                  href={historyHref}
                  variant="body2"
                  color="text.secondary"
                  underline="always"
                  sx={{
                    transition: 'color 150ms ease',
                    '&:hover': {
                      color: 'text.primary',
                    },
                  }}
                >
                  もっと詳しく
                </Link>
              </Box>
            </Box>
          </Reveal>

          <Reveal mode="inView" y={18} duration={500}>
            <Box>
              <Typography variant="subtitle2" color="text.secondary" gutterBottom sx={{ mb: 1.5 }}>
                テーマカラー
              </Typography>
              <Grid container spacing={2}>
                {profile.brandColors.map((color, idx) => (
                  <Grid key={color.hex} size={{ xs: 12, sm: 4 }}>
                    <Reveal
                      mode="inView"
                      y={20}
                      duration={480}
                      delay={(idx % 3) * 70}
                      interactive="card"
                      sx={{ height: '100%' }}
                    >
                      <Paper variant="outlined" sx={{ p: 1.5, height: '100%' }}>
                        <Stack direction="row" spacing={1.5} sx={{ alignItems: 'center' }}>
                          <Box
                            sx={{
                              width: 40,
                              height: 40,
                              borderRadius: 1,
                              bgcolor: color.hex,
                              border: 1,
                              borderColor: 'divider',
                              flexShrink: 0,
                            }}
                          />
                          <Stack sx={{ alignItems: 'flex-start', minWidth: 0 }}>
                            <Button
                              size="small"
                              color="inherit"
                              onClick={() => handleCopy(color.hex)}
                              sx={{
                                minWidth: 0,
                                px: 0,
                                py: 0,
                                justifyContent: 'flex-start',
                                textAlign: 'left',
                                fontFamily: MONO_FONT_FAMILY,
                                textTransform: 'none',
                              }}
                            >
                              {color.hex}
                            </Button>
                            <Button
                              size="small"
                              color="inherit"
                              onClick={() => handleCopy(color.rgb)}
                              sx={{
                                minWidth: 0,
                                px: 0,
                                py: 0,
                                justifyContent: 'flex-start',
                                textAlign: 'left',
                                fontFamily: MONO_FONT_FAMILY,
                                color: 'text.secondary',
                                fontSize: '0.75rem',
                              }}
                            >
                              {color.rgb}
                            </Button>
                          </Stack>
                        </Stack>
                      </Paper>
                    </Reveal>
                  </Grid>
                ))}
              </Grid>
            </Box>
          </Reveal>
        </Stack>
      </PagePaper>

      <Snackbar
        open={Boolean(copiedText)}
        autoHideDuration={1500}
        onClose={() => setCopiedText(null)}
        message={copiedText ? `コピーしました: ${copiedText}` : ''}
      />
    </MuiShell>
  );
}
