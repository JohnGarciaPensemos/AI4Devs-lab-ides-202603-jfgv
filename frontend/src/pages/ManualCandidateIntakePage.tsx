import React, { useMemo, useState } from 'react';
import Alert from '@mui/material/Alert';
import Box from '@mui/material/Box';
import Button from '@mui/material/Button';
import Container from '@mui/material/Container';
import FormControl from '@mui/material/FormControl';
import FormHelperText from '@mui/material/FormHelperText';
import FormLabel from '@mui/material/FormLabel';
import Link from '@mui/material/Link';
import Stack from '@mui/material/Stack';
import TextField from '@mui/material/TextField';
import Typography from '@mui/material/Typography';
import { Link as RouterLink } from 'react-router-dom';
import { postManualCandidate } from '../api/candidates';
import {
  manualCandidateCopy,
  MAX_CV_BYTES,
  type ManualCandidateLocale,
} from '../i18n/manualCandidateIntake';

export type ManualCandidateIntakePageProps = Readonly<{
  locale: ManualCandidateLocale;
}>;

type FieldErrors = Partial<
  Record<'firstName' | 'lastName' | 'email' | 'cv', string>
>;

const emailOk = (v: string): boolean => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v);

export function ManualCandidateIntakePage({
  locale,
}: ManualCandidateIntakePageProps): React.ReactElement {
  const t = manualCandidateCopy[locale];
  const [firstName, setFirstName] = useState('');
  const [lastName, setLastName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [address, setAddress] = useState('');
  const [educationSummary, setEducationSummary] = useState('');
  const [experienceSummary, setExperienceSummary] = useState('');
  const [file, setFile] = useState<File | null>(null);
  const [errors, setErrors] = useState<FieldErrors>({});
  const [submitting, setSubmitting] = useState(false);
  const [message, setMessage] = useState<{ kind: 'ok-new' | 'ok-reused' } | { kind: 'error'; text: string } | null>(
    null,
  );

  const cvError = useMemo((): string | undefined => {
    if (!file) return undefined;
    const lower = file.name.toLowerCase();
    if (!lower.endsWith('.pdf') && !lower.endsWith('.docx')) {
      return t.invalidFileType;
    }
    if (file.size > MAX_CV_BYTES) {
      return t.fileTooLarge;
    }
    return undefined;
  }, [file, t.invalidFileType, t.fileTooLarge]);

  const validate = (): boolean => {
    const next: FieldErrors = {};
    if (!firstName.trim()) next.firstName = t.required;
    if (!lastName.trim()) next.lastName = t.required;
    if (!email.trim()) next.email = t.required;
    else if (!emailOk(email.trim())) next.email = t.invalidEmail;
    const cvErr = cvError;
    if (cvErr) next.cv = cvErr;
    setErrors(next);
    return Object.keys(next).length === 0;
  };

  const onSubmit = async (e: React.FormEvent): Promise<void> => {
    e.preventDefault();
    setMessage(null);
    if (!validate()) {
      setMessage({ kind: 'error', text: t.errorValidation });
      return;
    }
    setSubmitting(true);
    try {
      const fd = new FormData();
      fd.append('firstName', firstName.trim());
      fd.append('lastName', lastName.trim());
      fd.append('email', email.trim());
      if (phone.trim()) fd.append('phone', phone.trim());
      if (address.trim()) fd.append('address', address.trim());
      if (educationSummary.trim()) fd.append('educationSummary', educationSummary.trim());
      if (experienceSummary.trim()) fd.append('experienceSummary', experienceSummary.trim());
      if (file) fd.append('cv', file);

      const res = await postManualCandidate(fd);
      if (res.status === 201) {
        setMessage({ kind: 'ok-new' });
        return;
      }
      if (res.status === 200) {
        setMessage({ kind: 'ok-reused' });
        return;
      }
      let detail = '';
      try {
        const body = (await res.json()) as { error?: string };
        detail = body.error ? `: ${body.error}` : '';
      } catch {
        /* ignore */
      }
      setMessage({ kind: 'error', text: `${t.errorValidation}${detail}` });
    } catch {
      setMessage({ kind: 'error', text: t.errorNetwork });
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <Container maxWidth="md" sx={{ py: 3 }}>
      <Typography variant="body2" sx={{ mb: 1 }}>
        <Link component={RouterLink} to="/" aria-label={t.homeTitle} underline="hover">
          ←
        </Link>
      </Typography>
      <Typography variant="h4" component="h1" gutterBottom>
        {t.pageTitle}
      </Typography>
      <Box component="form" onSubmit={(e) => void onSubmit(e)} noValidate>
        <Stack spacing={2}>
          <TextField
            id="firstName"
            name="firstName"
            label={t.firstName}
            value={firstName}
            onChange={(ev) => setFirstName(ev.target.value)}
            error={Boolean(errors.firstName)}
            helperText={errors.firstName}
            autoComplete="given-name"
            fullWidth
            required
          />
          <TextField
            id="lastName"
            name="lastName"
            label={t.lastName}
            value={lastName}
            onChange={(ev) => setLastName(ev.target.value)}
            error={Boolean(errors.lastName)}
            helperText={errors.lastName}
            autoComplete="family-name"
            fullWidth
            required
          />
          <TextField
            id="email"
            name="email"
            label={t.email}
            type="email"
            value={email}
            onChange={(ev) => setEmail(ev.target.value)}
            error={Boolean(errors.email)}
            helperText={errors.email}
            autoComplete="email"
            fullWidth
            required
          />
          <TextField
            id="phone"
            name="phone"
            label={t.phone}
            value={phone}
            onChange={(ev) => setPhone(ev.target.value)}
            fullWidth
            autoComplete="tel"
          />
          <TextField
            id="address"
            name="address"
            label={t.address}
            value={address}
            onChange={(ev) => setAddress(ev.target.value)}
            multiline
            minRows={3}
            fullWidth
          />
          <TextField
            id="educationSummary"
            name="educationSummary"
            label={t.education}
            value={educationSummary}
            onChange={(ev) => setEducationSummary(ev.target.value)}
            multiline
            minRows={3}
            fullWidth
          />
          <TextField
            id="experienceSummary"
            name="experienceSummary"
            label={t.experience}
            value={experienceSummary}
            onChange={(ev) => setExperienceSummary(ev.target.value)}
            multiline
            minRows={3}
            fullWidth
          />
          <FormControl error={Boolean(errors.cv)} fullWidth>
            <FormLabel id="cv-label">{t.cvLabel}</FormLabel>
            <Box sx={{ mt: 1 }}>
              <input
                id="cv"
                name="cv"
                type="file"
                accept=".pdf,.docx,application/pdf,application/vnd.openxmlformats-officedocument.wordprocessingml.document"
                onChange={(ev) => setFile(ev.target.files?.[0] ?? null)}
                aria-labelledby="cv-label"
                aria-invalid={errors.cv ? true : undefined}
              />
            </Box>
            {errors.cv ? <FormHelperText>{errors.cv}</FormHelperText> : null}
          </FormControl>
          <Button type="submit" variant="contained" color="primary" disabled={submitting}>
            {submitting ? t.submitting : t.submit}
          </Button>
        </Stack>
      </Box>
      {message?.kind === 'error' ? (
        <Alert severity="error" role="alert" sx={{ mt: 2 }}>
          {message.text}
        </Alert>
      ) : null}
      {message?.kind === 'ok-new' ? (
        <Alert severity="success" role="status" sx={{ mt: 2 }}>
          {t.successNew}
        </Alert>
      ) : null}
      {message?.kind === 'ok-reused' ? (
        <Alert severity="success" role="status" sx={{ mt: 2 }}>
          {t.successReused}
        </Alert>
      ) : null}
    </Container>
  );
}
