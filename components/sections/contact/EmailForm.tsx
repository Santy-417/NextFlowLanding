'use client'

import { Box, Button, Grid, TextField, Alert } from '@mui/material'
import Send from '@mui/icons-material/Send'
import { useContactForm } from '@/hooks/useContactForm'

const inputSx = {
  '& .MuiOutlinedInput-root': {
    color: '#FFFFFF',
    '& fieldset': { borderColor: 'rgba(255,255,255,0.1)' },
    '&:hover fieldset': { borderColor: 'rgba(139,92,246,0.6)' },
    '&.Mui-focused fieldset': { borderColor: '#A855F7' },
    backgroundColor: 'rgba(255,255,255,0.03)',
    borderRadius: '10px',
  },
  '& .MuiInputLabel-root': { color: '#9CA3AF' },
  '& .MuiInputLabel-root.Mui-focused': { color: '#A855F7' },
};

export default function EmailForm(){
  const { register, handleSubmit, errors, formState } = useContactForm()
  return (
    <Box component="form" onSubmit={handleSubmit}>
    <Grid container spacing={3}>
      <Grid item xs={12} sm={6}>
        <TextField
          {...register('name')}
          label="Nombre *"
          fullWidth
          error={!!errors.name}
          helperText={errors.name?.message}
          sx={inputSx}
          inputProps={{ 'data-lpignore': 'true' }}
        />
      </Grid>

      <Grid item xs={12} sm={6}>
        <TextField
          {...register('email')}
          label="Email *"
          type="email"
          fullWidth
          error={!!errors.email}
          helperText={errors.email?.message}
          sx={inputSx}
          inputProps={{ 'data-lpignore': 'true' }}
        />
      </Grid>

      <Grid item xs={12} sm={6}>
        <TextField
          {...register('phone')}
          label="Teléfono"
          fullWidth
          error={!!errors.phone}
          helperText={errors.phone?.message}
          sx={inputSx}
          inputProps={{ 'data-lpignore': 'true' }}
        />
      </Grid>

      <Grid item xs={12} sm={6}>
        <TextField
          {...register('company')}
          label="Empresa"
          fullWidth
          error={!!errors.company}
          helperText={errors.company?.message}
          sx={inputSx}
          inputProps={{ 'data-lpignore': 'true' }}
        />
      </Grid>

      <Grid item xs={12}>
        <TextField
          {...register('message')}
          label="Mensaje *"
          multiline
          rows={5}
          fullWidth
          error={!!errors.message}
          helperText={errors.message?.message}
          sx={inputSx}
          inputProps={{ 'data-lpignore': 'true' }}
        />
      </Grid>

      <Grid item xs={12}>
        <Button
          type="submit"
          variant="contained"
          size="large"
          fullWidth
          disabled={formState.isSubmitting}
          startIcon={<Send />}
          sx={{
            background: 'linear-gradient(135deg, #A855F7 0%, #E879F9 100%)',
            color: '#FFFFFF',
            py: 1.75,
            fontSize: '1rem',
            fontWeight: 600,
            borderRadius: '12px',
            textTransform: 'none',
            boxShadow: '0 8px 24px rgba(168,85,247,0.3)',
            transition: 'transform 0.2s ease, box-shadow 0.2s ease',
            '&:hover': {
              background: 'linear-gradient(135deg, #C026D3 0%, #A855F7 100%)',
              boxShadow: '0 12px 32px rgba(168,85,247,0.45)',
              transform: 'translateY(-2px)',
            },
            '&:disabled': {
              background: 'rgba(255,255,255,0.08)',
              color: 'rgba(255,255,255,0.3)',
            },
          }}
        >
          {formState.isSubmitting ? 'Enviando...' : 'Enviar mensaje'}
        </Button>
      </Grid>

      {formState.isSuccess && (
        <Grid item xs={12}>
          <Alert severity="success">¡Mensaje enviado! Te responderemos pronto.</Alert>
        </Grid>
      )}

      {formState.isError && (
        <Grid item xs={12}>
          <Alert severity="error">
            {formState.errorMessage || 'Error al enviar. Intenta de nuevo.'}
          </Alert>
        </Grid>
      )}
    </Grid>
  </Box>
  )
}
