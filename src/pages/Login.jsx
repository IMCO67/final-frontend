import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { Alert, Box, Button, Paper, TextField, Typography } from '@mui/material'
import LocalOfferIcon from '@mui/icons-material/LocalOffer'
import { useAuth } from '../context/AuthContext'

export default function Login() {
  const [number, setNumber] = useState('')
  const [password, setPassword] = useState('')
  const [error, setError] = useState('')
  const [loading, setLoading] = useState(false)
  const { login } = useAuth()
  const navigate = useNavigate()

  const submit = async e => {
    e.preventDefault()
    setError('')
    setLoading(true)
    const ok = await login(number.trim(), password)
    setLoading(false)
    if (ok) navigate('/')
    else setError('Número de empleado o contraseña incorrectos.')
  }

  return <Box sx={{ minHeight: '100vh', display: 'grid', placeItems: 'center', bgcolor: '#f5f7fa', p: 2 }}>
    <Paper sx={{ width: '100%', maxWidth: 420, p: 4 }} elevation={3}>
      <Box sx={{ textAlign: 'center', mb: 3 }}>
        <Box component="img" src="/logo_BIC.png" alt="Logo BIC" sx={{ height: 40, objectFit: 'contain', borderRadius: 1 }} />
        <Typography color="text.secondary">Control de Etiquetas</Typography>
      </Box>
      <Typography variant="h6" mb={2}>Iniciar sesión</Typography>
      <Box component="form" onSubmit={submit} sx={{ display: 'grid', gap: 2 }}>
        {error && <Alert severity="error">{error}</Alert>}
        <TextField label="Número de empleado" value={number} onChange={e => setNumber(e.target.value)} required fullWidth />
        <TextField label="Contraseña" type="password" value={password} onChange={e => setPassword(e.target.value)} required fullWidth />
        <Button type="submit" variant="contained" size="large" disabled={loading}>
          {loading ? 'Ingresando...' : 'Ingresar'}
        </Button>
      </Box>
    </Paper>
  </Box>
}
