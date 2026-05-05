import { createTheme } from '@mui/material/styles';
import { enUS, esES } from '@mui/material/locale';
import type { ManualCandidateLocale } from './i18n/manualCandidateIntake';

export function createAppTheme(locale: ManualCandidateLocale) {
  return createTheme(
    {
      typography: {
        fontFamily: '"Roboto", "Helvetica", "Arial", sans-serif',
      },
      palette: {
        primary: { main: '#1976d2' },
        secondary: { main: '#00897b' },
      },
    },
    locale === 'es' ? esES : enUS,
  );
}
