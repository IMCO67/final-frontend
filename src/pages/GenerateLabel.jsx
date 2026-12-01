import { useMemo, useState } from 'react'
import { Alert, Box, Button, MenuItem, Paper, Snackbar, TextField, Typography } from '@mui/material'
import PrintIcon from '@mui/icons-material/Print'
import SaveAltIcon from '@mui/icons-material/SaveAlt'
import { useData } from '../context/DataContext'
import { apiFetch } from '../services/api'
import { downloadLabelPdf, simulatePrint } from './labelUtils'

export default function GenerateLabel() {
  const { orders, labels, refreshLabels, refreshOrders } = useData()
  const [orderId, setOrderId] = useState('')
  const [pieces, setPieces] = useState(50)
  const [notice, setNotice] = useState('')
  const [severity, setSeverity] = useState('success')
  const [preview, setPreview] = useState(null)

  const order = orders.find(o => o._id === orderId)

  const nextBox = useMemo(() => {
    if (!order) return 1
    const usadas = new Set(labels.filter(l => l.id_pedido === order.id_pedido).map(l => Number(l.caja)))
    for (let i = 1; i <= order.numero_cajas; i++) {
      if (!usadas.has(i)) return i
    }
    return order.numero_cajas + 1
  }, [order, labels])

  const create = () => {
    if (!order) return
    if ((order.cajas_generadas ?? 0) >= order.numero_cajas) {
      setSeverity('warning')
      setNotice('Este pedido ya cuenta con todas las etiquetas necesarias.')
      return
    }
    const label = {
      pedidoId: order._id,
      id_pedido: order.id_pedido,
      cliente: order.cliente,
      producto: order.producto,
      caja: nextBox,
      piezas: Number(pieces),
      fecha: new Date().toLocaleString('es-MX'),
    }
    setPreview(label)
  }

  const saveAndPrint = async () => {
    try {
      const res = await apiFetch('/etiquetas', {
        method: 'POST',
        body: JSON.stringify({
          pedidoId: preview.pedidoId,
          caja: preview.caja,
          piezas: preview.piezas,
        }),
      })
      await Promise.all([refreshLabels(), refreshOrders()])
      simulatePrint(res.etiqueta)
      setSeverity('success')
      setNotice('Etiqueta guardada en MongoDB. Impresión simulada correctamente.')
      setPreview(null)
      setOrderId('')
    } catch (err) {
      setSeverity('error')
      setNotice(err.message)
    }
  }

  return (
    <Box>
      <Typography variant="h5" mb={3}>Generar etiqueta</Typography>
      <Box sx={{ display: 'grid', gridTemplateColumns: { xs: '1fr', md: 'minmax(280px,420px) 1fr' }, gap: 3 }}>
        <Paper variant="outlined" sx={{ p: 3, display: 'grid', gap: 2, alignContent: 'start' }}>
          <Typography fontWeight={600}>Datos de producción</Typography>
          <TextField select label="Cliente / pedido" value={orderId} onChange={e => { setOrderId(e.target.value); setPreview(null) }}>
            <MenuItem value="">Seleccionar pedido</MenuItem>
            {orders.map(o => (
              <MenuItem key={o._id} value={o._id}>
                {o.cliente} — Pedido {o.id_pedido}
              </MenuItem>
            ))}
          </TextField>
          <TextField select label="Pedido" value={orderId} onChange={e => { setOrderId(e.target.value); setPreview(null) }}>
            <MenuItem value="">Seleccionar pedido</MenuItem>
            {orders.map(o => (
              <MenuItem key={o._id} value={o._id}>Pedido {o.id_pedido}</MenuItem>
            ))}
          </TextField>
          <TextField label="Producto" value={order?.producto || ''} disabled />
          <TextField label="Número de caja (automático)" value={order ? nextBox : ''} disabled />
          <TextField label="Cantidad de piezas" type="number" value={pieces} onChange={e => setPieces(e.target.value)} inputProps={{ min: 1 }} />
          <Button variant="contained" onClick={create} disabled={!order || Number(pieces) <= 0}>
            Generar vista previa
          </Button>
          {order && (
            <Alert severity="info">
              Pedido de {order.cantidad} piezas · {order.numero_cajas} cajas calculadas · {order.porcentaje_avance ?? 0}% completado
            </Alert>
          )}
        </Paper>
        <Paper variant="outlined" sx={{ p: 3, minHeight: 260 }}>
          <Typography fontWeight={600} mb={2}>Vista previa de etiqueta</Typography>
          {preview ? (
            <Box sx={{ border: '2px dashed #777', maxWidth: 380, p: 3, mx: 'auto', display: 'grid', gap: 1 }}>
              <Typography fontWeight={700} textAlign="center">ETIQUETA DE PRODUCCIÓN – LAPICERAS BIC</Typography>
              <Typography>Pedido: {preview.id_pedido}</Typography>
              <Typography>Cliente: {preview.cliente}</Typography>
              <Typography>Producto: {preview.producto}</Typography>
              <Typography>Caja: {preview.caja}</Typography>
              <Typography>Piezas: {preview.piezas}</Typography>
              <Typography variant="caption">Fecha: {preview.fecha}</Typography>
              <Box sx={{ display: 'flex', gap: 1, mt: 2 }}>
                <Button startIcon={<SaveAltIcon />} onClick={() => downloadLabelPdf(preview)}>Descargar PDF</Button>
                <Button startIcon={<PrintIcon />} variant="contained" onClick={saveAndPrint}>Guardar e imprimir</Button>
              </Box>
            </Box>
          ) : (
            <Typography color="text.secondary">
              Selecciona un pedido y genera la vista previa para visualizar la etiqueta.
            </Typography>
          )}
        </Paper>
      </Box>
      <Snackbar open={!!notice} autoHideDuration={3500} onClose={() => setNotice('')}>
        <Alert onClose={() => setNotice('')} severity={severity}>{notice}</Alert>
      </Snackbar>
    </Box>
  )
}
