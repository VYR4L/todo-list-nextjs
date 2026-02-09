'use client';

/**
 * TEMPLATE: MainLayout
 * Main application layout with theme controls
 */

import {
  AppBar,
  Toolbar,
  Typography,
  Container,
  IconButton,
  Box,
  Menu,
  MenuItem,
  Stack,
  Tooltip,
} from '@mui/material';
import { useState } from 'react';
import Brightness4Icon from '@mui/icons-material/Brightness4';
import Brightness7Icon from '@mui/icons-material/Brightness7';
import PaletteIcon from '@mui/icons-material/Palette';
import { useThemeRegistry } from '@/hooks';
import { TThemeScheme } from '@/types';

export interface MainLayoutProps {
  children: React.ReactNode;
}

const themeSchemes: { value: TThemeScheme; label: string }[] = [
  { value: 'minimalist', label: 'Minimalist' },
  { value: 'neubrutalism', label: 'Neubrutalism' },
  { value: 'aurora', label: 'Aurora' },
  { value: 'glassmorphism', label: 'Glassmorphism' },
  { value: 'claymorphism', label: 'Claymorphism' },
  { value: 'bauhaus', label: 'Bauhaus' },
  { value: 'organic-flow', label: 'Organic Flow' },
];

export function MainLayout({ children }: MainLayoutProps) {
  const { mode, scheme, toggleMode, setScheme, mounted } = useThemeRegistry();
  const [anchorEl, setAnchorEl] = useState<null | HTMLElement>(null);

  const handleThemeMenuOpen = (event: React.MouseEvent<HTMLElement>) => {
    setAnchorEl(event.currentTarget);
  };

  const handleThemeMenuClose = () => {
    setAnchorEl(null);
  };

  const handleSchemeChange = (newScheme: TThemeScheme) => {
    setScheme(newScheme);
    handleThemeMenuClose();
  };

  if (!mounted) {
    return null; // Prevent flash of unstyled content
  }

  return (
    <Box sx={{ minHeight: '100vh', display: 'flex', flexDirection: 'column' }}>
      <AppBar position="static" elevation={0}>
        <Toolbar>
          <Typography variant="h6" component="h1" sx={{ flexGrow: 1, fontWeight: 'bold' }}>
            📝 Todo List
          </Typography>

          <Stack direction="row" spacing={1}>
            <Tooltip title="Change theme scheme">
              <IconButton
                color="inherit"
                onClick={handleThemeMenuOpen}
                aria-label="Change theme scheme"
                aria-haspopup="true"
              >
                <PaletteIcon />
              </IconButton>
            </Tooltip>

            <Tooltip title={`Switch to ${mode === 'light' ? 'dark' : 'light'} mode`}>
              <IconButton
                color="inherit"
                onClick={toggleMode}
                aria-label={`Switch to ${mode === 'light' ? 'dark' : 'light'} mode`}
              >
                {mode === 'dark' ? <Brightness7Icon /> : <Brightness4Icon />}
              </IconButton>
            </Tooltip>
          </Stack>

          <Menu
            anchorEl={anchorEl}
            open={Boolean(anchorEl)}
            onClose={handleThemeMenuClose}
            aria-label="Theme scheme menu"
          >
            {themeSchemes.map((themeOption) => (
              <MenuItem
                key={themeOption.value}
                onClick={() => handleSchemeChange(themeOption.value)}
                selected={scheme === themeOption.value}
              >
                {themeOption.label}
              </MenuItem>
            ))}
          </Menu>
        </Toolbar>
      </AppBar>

      <Container maxWidth="lg" sx={{ py: 4, flex: 1 }}>
        {children}
      </Container>

      <Box
        component="footer"
        sx={{
          py: 2,
          textAlign: 'center',
          borderTop: 1,
          borderColor: 'divider',
        }}
      >
        <Typography variant="body2" color="text.secondary">
          Built with Next.js 15 + TypeScript + Material UI
        </Typography>
      </Box>
    </Box>
  );
}
