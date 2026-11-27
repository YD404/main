import React, { useEffect, useRef, useState } from 'react';
import { ThemeProvider, useColorScheme } from '@mui/material/styles';
import CssBaseline from '@mui/material/CssBaseline';
import AppBar from '@mui/material/AppBar';
import Toolbar from '@mui/material/Toolbar';
import Container from '@mui/material/Container';
import Box from '@mui/material/Box';
import Stack from '@mui/material/Stack';
import Typography from '@mui/material/Typography';
import Button from '@mui/material/Button';
import IconButton from '@mui/material/IconButton';
import Dialog from '@mui/material/Dialog';
import List from '@mui/material/List';
import ListItem from '@mui/material/ListItem';
import ListItemButton from '@mui/material/ListItemButton';
import ListItemText from '@mui/material/ListItemText';
import CloseIcon from '@mui/icons-material/Close';
import DarkModeIcon from '@mui/icons-material/DarkMode';
import LightModeIcon from '@mui/icons-material/LightMode';
import MenuIcon from '@mui/icons-material/Menu';
import { siteTheme } from '../theme/theme';
import Reveal, { ARGO_EASE } from './Reveal';

const REVEAL_EASING = ARGO_EASE;
const MENU_ENTER_MS = 500;
const MENU_EXIT_MS = 340;

function normalizePath(path: string): string {
  return path.replace(/\/index\.html$/, '/').replace(/\/+$/, '') || '/';
}

function isPathActive(currentPath: string, targetHref: string, exact = false): boolean {
  const current = normalizePath(currentPath);
  const target = normalizePath(targetHref);
  if (exact) {
    return current === target;
  }
  return current === target || current.startsWith(`${target}/`);
}

export interface NavLink {
  href: string;
  label: string;
}

export interface BaseViewProps {
  homeHref: string;
  navItems: NavLink[];
  currentPath: string;
}

interface RevealOrigin {
  x: number;
  y: number;
  radius: number;
}

interface MuiShellProps extends BaseViewProps {
  pageTitle?: string;
  showPageTitle?: boolean;
  children: React.ReactNode;
}

const COPYRIGHT_START_YEAR = 2020;

function ThemeToggleButton() {
  const { mode, setMode } = useColorScheme();
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  const isLight = mounted && mode === 'light';

  return (
    <Button
      size="small"
      color="inherit"
      onClick={() => setMode(isLight ? 'dark' : 'light')}
      aria-label="テーマ切替"
      title="テーマ切替"
      startIcon={isLight ? <DarkModeIcon fontSize="small" /> : <LightModeIcon fontSize="small" />}
      sx={{
        color: 'text.secondary',
        fontSize: '0.75rem',
        textTransform: 'none',
        '&:hover': {
          color: 'text.primary',
        },
      }}
    >
      {mounted ? (isLight ? 'ダークモード' : 'ライトモード') : 'テーマ切替'}
    </Button>
  );
}

function ShellContent({
  pageTitle,
  showPageTitle = true,
  homeHref,
  navItems,
  currentPath,
  children,
}: MuiShellProps) {
  const [menuOpen, setMenuOpen] = useState(false);
  const [currentYear, setCurrentYear] = useState<number>(() => new Date().getFullYear());
  const [revealed, setRevealed] = useState(false);
  const [revealOrigin, setRevealOrigin] = useState<RevealOrigin>({
    x: 28,
    y: 28,
    radius: 1200,
  });
  const menuButtonRef = useRef<HTMLButtonElement | null>(null);

  useEffect(() => {
    setCurrentYear(new Date().getFullYear());
  }, []);

  useEffect(() => {
    if (!menuOpen) {
      setRevealed(false);
      return;
    }

    let frame2 = 0;
    const frame1 = requestAnimationFrame(() => {
      frame2 = requestAnimationFrame(() => {
        setRevealed(true);
      });
    });

    return () => {
      cancelAnimationFrame(frame1);
      cancelAnimationFrame(frame2);
    };
  }, [menuOpen]);

  const handleOpenMenu = () => {
    const rect = menuButtonRef.current?.getBoundingClientRect();
    if (rect) {
      const x = rect.left + rect.width / 2;
      const y = rect.top + rect.height / 2;
      const maxDx = Math.max(x, window.innerWidth - x);
      const maxDy = Math.max(y, window.innerHeight - y);
      const radius = Math.ceil(Math.hypot(maxDx, maxDy)) + 16;
      setRevealOrigin({ x, y, radius });
    }
    setRevealed(false);
    setMenuOpen(true);
  };

  const handleCloseMenu = () => {
    setRevealed(false);
    setMenuOpen(false);
  };

  const mobileMenuItems = [
    { href: homeHref, label: 'ホーム', isHome: true },
    ...navItems.map((item) => ({ ...item, isHome: false })),
  ];

  return (
    <Box sx={{ minHeight: '100vh', display: 'flex', flexDirection: 'column' }}>
      <AppBar position="sticky">
        <Container maxWidth="md" disableGutters>
          <Toolbar>
            <Typography
              variant="h6"
              component="a"
              href={homeHref}
              sx={{
                color: 'inherit',
                textDecoration: 'none',
                mr: 3,
                whiteSpace: 'nowrap',
              }}
            >
              404_YD
            </Typography>

            <Box sx={{ flexGrow: 1, display: { xs: 'none', sm: 'flex' }, gap: 0.5 }}>
              {navItems.map((item) => {
                const active = isPathActive(currentPath, item.href);
                return (
                  <Button
                    key={item.href}
                    component="a"
                    href={item.href}
                    color="inherit"
                    size="small"
                    sx={{
                      position: 'relative',
                      color: active ? 'primary.main' : 'inherit',
                      opacity: active ? 1 : 0.78,
                      fontWeight: active ? 700 : 400,
                      ...(active && {
                        '&::after': {
                          content: '""',
                          position: 'absolute',
                          left: 8,
                          right: 8,
                          bottom: 3,
                          height: '2px',
                          borderRadius: '1px',
                          backgroundColor: 'primary.main',
                        },
                      }),
                    }}
                  >
                    {item.label}
                  </Button>
                );
              })}
            </Box>

            <Box sx={{ flexGrow: { xs: 1, sm: 0 } }} />
            <IconButton
              ref={menuButtonRef}
              color="inherit"
              edge="end"
              onClick={handleOpenMenu}
              aria-label="メニューを開く"
              aria-expanded={menuOpen}
              sx={{ display: { sm: 'none' } }}
            >
              <MenuIcon />
            </IconButton>
          </Toolbar>
        </Container>
      </AppBar>

      <Dialog
        fullScreen
        open={menuOpen}
        onClose={handleCloseMenu}
        aria-label="モバイルナビゲーション"
        transitionDuration={{ enter: MENU_ENTER_MS, exit: MENU_EXIT_MS }}
        slotProps={{
          backdrop: {
            sx: {
              backdropFilter: 'blur(4px)',
              WebkitBackdropFilter: 'blur(4px)',
              backgroundColor: 'rgba(0, 0, 0, 0.2)',
            },
          },
          transition: {
            easing: {
              enter: 'cubic-bezier(0, 0.95, 0.2, 1)',
              exit: 'cubic-bezier(0.85, 0, 1, 1)',
            },
          },
          paper: {
            variant: 'elevation',
            elevation: 0,
            sx: {
              color: 'text.primary',
              backgroundColor: 'transparent',
              backgroundImage: 'none',
              boxShadow: 'none',
              border: 'none',
              backdropFilter: 'none',
              WebkitBackdropFilter: 'none',
              overflow: 'hidden',
              position: 'relative',
            },
          },
        }}
      >
        <Box
          aria-hidden="true"
          sx={(theme) => ({
            position: 'fixed',
            top: revealOrigin.y - revealOrigin.radius,
            left: revealOrigin.x - revealOrigin.radius,
            width: revealOrigin.radius * 2,
            height: revealOrigin.radius * 2,
            borderRadius: '50%',
            pointerEvents: 'none',
            backgroundColor: 'rgba(248, 245, 255, 0.95)',
            ...theme.applyStyles('dark', {
              backgroundColor: 'rgba(26, 17, 52, 0.95)',
            }),
            transform: revealed ? 'scale(1)' : 'scale(0)',
            transition: revealed
              ? `transform ${MENU_ENTER_MS}ms ${REVEAL_EASING}`
              : `transform ${MENU_EXIT_MS}ms ${REVEAL_EASING}`,
            willChange: 'transform',
            '@media (prefers-reduced-motion: reduce)': {
              transition: 'none',
            },
          })}
        />

        <Box sx={{ position: 'relative', zIndex: 1, borderBottom: '1px solid transparent' }}>
          <Container maxWidth="md" disableGutters>
            <Toolbar>
              <Box sx={{ flexGrow: 1 }} />
              <IconButton
                color="inherit"
                edge="end"
                onClick={handleCloseMenu}
                aria-label="メニューを閉じる"
                sx={{
                  opacity: revealed ? 1 : 0,
                  transform: revealed ? 'scale(1) rotate(0deg)' : 'scale(0.85) rotate(-45deg)',
                  transition: revealed
                    ? `opacity 250ms ${REVEAL_EASING} 120ms, transform 250ms ${REVEAL_EASING} 120ms`
                    : `opacity 150ms ${REVEAL_EASING}, transform 150ms ${REVEAL_EASING}`,
                  '@media (prefers-reduced-motion: reduce)': {
                    transition: 'none',
                  },
                }}
              >
                <CloseIcon />
              </IconButton>
            </Toolbar>
          </Container>
        </Box>

        <Box
          component="nav"
          aria-label="モバイルナビゲーション"
          sx={{
            position: 'relative',
            zIndex: 1,
            flex: 1,
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            px: 2,
            pb: 6,
          }}
        >
          <List
            sx={{
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'center',
              gap: 1.5,
              width: '100%',
              maxWidth: 320,
            }}
          >
            {mobileMenuItems.map((item, index) => {
              const active = isPathActive(currentPath, item.href, item.isHome);
              const enterDelay = 140 + index * 55;
              const exitDelay = (mobileMenuItems.length - 1 - index) * 25;

              return (
                <ListItem
                  key={item.href}
                  disablePadding
                  sx={{
                    justifyContent: 'center',
                    opacity: revealed ? 1 : 0,
                    transform: revealed ? 'translateY(0)' : 'translateY(-16px)',
                    transition: revealed
                      ? `opacity 400ms ${REVEAL_EASING} ${enterDelay}ms, transform 400ms ${REVEAL_EASING} ${enterDelay}ms`
                      : `opacity 180ms ${REVEAL_EASING} ${exitDelay}ms, transform 180ms ${REVEAL_EASING} ${exitDelay}ms`,
                    '@media (prefers-reduced-motion: reduce)': {
                      transition: 'none',
                    },
                  }}
                >
                  <ListItemButton
                    component="a"
                    href={item.href}
                    selected={active}
                    onClick={handleCloseMenu}
                    aria-current={active ? 'page' : undefined}
                    sx={{
                      justifyContent: 'center',
                      borderRadius: 2,
                      px: 3,
                      py: 1.5,
                      textAlign: 'center',
                      color: active ? 'primary.main' : 'text.primary',
                      transition: 'background-color 250ms ease, color 250ms ease',
                      '&.Mui-selected': {
                        backgroundColor: 'transparent',
                        '&:hover': {
                          backgroundColor: 'action.hover',
                        },
                      },
                    }}
                  >
                    <ListItemText
                      primary={item.label}
                      sx={{ flex: '0 0 auto' }}
                      slotProps={{
                        primary: {
                          variant: 'h5',
                          sx: {
                            display: 'inline-block',
                            position: 'relative',
                            pb: 0.5,
                            fontWeight: active ? 700 : 600,
                            ...(active && {
                              '&::after': {
                                content: '""',
                                position: 'absolute',
                                left: 0,
                                right: 0,
                                bottom: 0,
                                height: '2px',
                                borderRadius: '1px',
                                backgroundColor: 'primary.main',
                              },
                            }),
                          },
                        },
                      }}
                    />
                  </ListItemButton>
                </ListItem>
              );
            })}
          </List>
        </Box>
      </Dialog>

      <Container maxWidth="md" component="main" sx={{ flex: 1, py: { xs: 3, sm: 5 } }}>
        {showPageTitle && pageTitle && (
          <Reveal mode="mount" y={16} duration={550}>
            <Typography variant="h5" component="h1" gutterBottom sx={{ mb: 3 }}>
              {pageTitle}
            </Typography>
          </Reveal>
        )}
        {children}
      </Container>

      <Box component="footer" sx={{ py: 4, textAlign: 'center' }}>
        <Stack spacing={1} sx={{ alignItems: 'center' }}>
          <ThemeToggleButton />
          <Typography variant="caption" color="text.secondary" suppressHydrationWarning>
            &copy; {currentYear > COPYRIGHT_START_YEAR ? `${COPYRIGHT_START_YEAR}-${currentYear}` : COPYRIGHT_START_YEAR} 404_YD
          </Typography>
        </Stack>
      </Box>
    </Box>
  );
}

export default function MuiShell(props: MuiShellProps) {
  return (
    <ThemeProvider theme={siteTheme} defaultMode="dark" noSsr>
      <CssBaseline />
      <ShellContent {...props} />
    </ThemeProvider>
  );
}
