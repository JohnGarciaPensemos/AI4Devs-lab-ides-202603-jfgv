import React, { useMemo, useState } from 'react';
import AppBar from '@mui/material/AppBar';
import Box from '@mui/material/Box';
import Button from '@mui/material/Button';
import CssBaseline from '@mui/material/CssBaseline';
import Link from '@mui/material/Link';
import Toolbar from '@mui/material/Toolbar';
import { ThemeProvider } from '@mui/material/styles';
import { BrowserRouter, Link as RouterLink, Route, Routes } from 'react-router-dom';
import './App.css';
import type { ManualCandidateLocale } from './i18n/manualCandidateIntake';
import { manualCandidateCopy } from './i18n/manualCandidateIntake';
import { HomePage } from './pages/HomePage';
import { ManualCandidateIntakePage } from './pages/ManualCandidateIntakePage';
import { createAppTheme } from './theme';

function App(): React.ReactElement {
  const [locale, setLocale] = useState<ManualCandidateLocale>('en');
  const t = manualCandidateCopy[locale];
  const theme = useMemo(() => createAppTheme(locale), [locale]);

  return (
    <BrowserRouter>
      <ThemeProvider theme={theme}>
        <CssBaseline />
        <div className="App">
          <AppBar position="static" color="primary" elevation={1}>
            <Toolbar sx={{ gap: 2, flexWrap: 'wrap' }}>
              <Link
                component={RouterLink}
                to="/"
                color="inherit"
                underline="hover"
                variant="body1"
                sx={{ fontWeight: 600 }}
              >
                {t.homeTitle}
              </Link>
              <Link
                component={RouterLink}
                to="/candidates/new"
                color="inherit"
                underline="hover"
                variant="body1"
              >
                {t.addCandidateLink}
              </Link>
              <Box sx={{ flexGrow: 1 }} />
              <Button color="inherit" onClick={() => setLocale(locale === 'en' ? 'es' : 'en')}>
                {t.languageToggle}
              </Button>
            </Toolbar>
          </AppBar>
          <Routes>
            <Route path="/" element={<HomePage locale={locale} />} />
            <Route path="/candidates/new" element={<ManualCandidateIntakePage locale={locale} />} />
          </Routes>
        </div>
      </ThemeProvider>
    </BrowserRouter>
  );
}

export default App;
