import { useEffect, useState } from 'react'
import { Box, Card, CardContent, Grid, Typography } from '@mui/material'
import { useAuth } from '../context/AuthContext'
import { apiFetch } from '../services/api'

export default function Home() {
  const { user } = useAuth()
  const [stats, setStats] = useState(null)

  useEffect(() => {
    if (user?.rol === 'Administrador') {
      apiFetch('/dashboard').then(setStats).catch(console.error)
    }
  }, [user])

  if (user?.rol !== 'Administrador' || !stats) {
    return (
      <Box sx={{ minHeight: 'calc(100vh - 100px)', p: 1 }}>
        <Typography variant="h5" fontWeight={600} mb={1}>
          Bienvenido, {user?.name}
        </Typography>
        <Typography color="text.secondary">
          Selecciona una opción en el menú lateral para comenzar.
        </Typography>
      </Box>
    )
  }

  const kpis = [
    { label: 'Total Pedidos', value: stats.kpis.total_pedidos },
    { label: 'Pedidos en Progreso', value: stats.kpis.pedidos_en_progreso },
    { label: 'Pedidos Terminados', value: stats.kpis.pedidos_terminados },
    { label: 'Etiquetas Generadas', value: stats.kpis.total_etiquetas },
    { label: 'Reimpresiones', value: stats.kpis.total_reimpresiones },
    { label: 'Empleados Activos', value: stats.kpis.total_empleados },
  ]

  return (
    <Box>
      <Typography variant="h5" mb={3}>Resumen de Producción</Typography>
      <Grid container spacing={2}>
        {kpis.map((item) => (
          <Grid item xs={12} sm={6} md={4} key={item.label}>
            <Card variant="outlined">
              <CardContent>
                <Typography color="text.secondary" fontSize={14}>{item.label}</Typography>
                <Typography variant="h4" fontWeight={700} mt={1}>{item.value}</Typography>
              </CardContent>
            </Card>
          </Grid>
        ))}
      </Grid>
    </Box>
  )
}
