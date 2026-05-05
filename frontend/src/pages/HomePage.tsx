import React from 'react';
import Button from '@mui/material/Button';
import Container from '@mui/material/Container';
import Typography from '@mui/material/Typography';
import { Link as RouterLink } from 'react-router-dom';
import type { ManualCandidateLocale } from '../i18n/manualCandidateIntake';
import { manualCandidateCopy } from '../i18n/manualCandidateIntake';

export type HomePageProps = Readonly<{
  locale: ManualCandidateLocale;
}>;

export function HomePage({ locale }: HomePageProps): React.ReactElement {
  const t = manualCandidateCopy[locale];
  return (
    <Container maxWidth="sm" sx={{ py: 3 }}>
      <Typography variant="h4" component="h1" gutterBottom>
        {t.homeTitle}
      </Typography>
      <Button variant="contained" color="primary" component={RouterLink} to="/candidates/new">
        {t.addCandidateLink}
      </Button>
    </Container>
  );
}
