export type ManualCandidateLocale = 'en' | 'es';

export const manualCandidateCopy: Record<
  ManualCandidateLocale,
  {
    homeTitle: string;
    addCandidateLink: string;
    languageToggle: string;
    pageTitle: string;
    firstName: string;
    lastName: string;
    email: string;
    phone: string;
    address: string;
    education: string;
    experience: string;
    cvLabel: string;
    submit: string;
    submitting: string;
    successNew: string;
    successReused: string;
    errorNetwork: string;
    errorValidation: string;
    required: string;
    invalidEmail: string;
    invalidFileType: string;
    fileTooLarge: string;
  }
> = {
  en: {
    homeTitle: 'LTI Recruiter',
    addCandidateLink: 'Add candidate',
    languageToggle: 'Español',
    pageTitle: 'Add candidate (manual)',
    firstName: 'First name',
    lastName: 'Last name',
    email: 'Email',
    phone: 'Phone (optional)',
    address: 'Address (optional)',
    education: 'Education summary (optional)',
    experience: 'Experience summary (optional)',
    cvLabel: 'CV — PDF or DOCX (optional)',
    submit: 'Save candidate',
    submitting: 'Saving…',
    successNew: 'Candidate profile created and linked to your organization.',
    successReused:
      'This email already existed in the platform; the profile was updated and linked to your organization.',
    errorNetwork: 'Could not reach the server. Try again.',
    errorValidation: 'Please fix the highlighted fields.',
    required: 'Required',
    invalidEmail: 'Enter a valid email',
    invalidFileType: 'Only PDF or DOCX files are allowed',
    fileTooLarge: 'File is too large (max 10 MB)',
  },
  es: {
    homeTitle: 'LTI Reclutador',
    addCandidateLink: 'Añadir candidato',
    languageToggle: 'English',
    pageTitle: 'Alta manual de candidato',
    firstName: 'Nombre',
    lastName: 'Apellidos',
    email: 'Correo',
    phone: 'Teléfono (opcional)',
    address: 'Dirección (opcional)',
    education: 'Formación (opcional)',
    experience: 'Experiencia (opcional)',
    cvLabel: 'CV — PDF o DOCX (opcional)',
    submit: 'Guardar candidato',
    submitting: 'Guardando…',
    successNew: 'Perfil de candidato creado y vinculado a su organización.',
    successReused:
      'Este correo ya existía en la plataforma; el perfil se actualizó y quedó vinculado a su organización.',
    errorNetwork: 'No se pudo contactar el servidor. Inténtelo de nuevo.',
    errorValidation: 'Revise los campos marcados.',
    required: 'Obligatorio',
    invalidEmail: 'Introduzca un correo válido',
    invalidFileType: 'Solo se permiten archivos PDF o DOCX',
    fileTooLarge: 'El archivo es demasiado grande (máx. 10 MB)',
  },
};

export const MAX_CV_BYTES = 10 * 1024 * 1024;
