import { useRef, useState } from 'react'
import { Alert, Box, Button, Chip, IconButton, Snackbar, Typography } from '@mui/material'
import DeleteIcon from '@mui/icons-material/Delete'
import UploadFileIcon from '@mui/icons-material/UploadFile'
import DataTable from '../components/DataTable'
import { useData } from '../context/DataContext'
import { apiFetch } from '../services/api'

export default function Orders() {
  const { orders, refreshOrders } = useData()
  const input = useRef(null)
  const [notice, setNotice] = useState('')
  const [severity, setSeverity] = useState('info')

  const showMsg = (msg, sev = 'info') => {
    setNotice(msg)
    setSeverity(sev)
  }

  const remove = async row => {
    if (row.estatus !== 'no iniciada') {
      showMsg('Solo se pueden eliminar pedidos no iniciados.', 'warning')
      return
    }
    try {
      await apiFetch(`/pedidos/${row._id}`, { method: 'DELETE' })
      await refreshOrders()
      showMsg('Pedido eliminado.', 'success')
    } catch (err) {
      showMsg(err.message, 'error')
    }
  }

  const importFile = async e => {
    const file = e.target.files?.[0]
    if (!file) return
    try {
      const formData = new FormData()
      formData.append('archivo', file)
      const res = await apiFetch('/pedidos/importar', {
        method: 'POST',
        body: formData,
      })
      await refreshOrders()
      const { importados, omitidos, errores } = res.resumen
      showMsg(`Importados: ${importados} | Omitidos: ${omitidos} | Errores: ${errores}`, 'success')
    } catch (err) {
      showMsg(err.message || 'No se pudo importar el archivo.', 'error')
    }
    e.target.value = ''
  }

  const rows = orders.map(o => ({
    ...o,
    amount: `${o.cantidad} ${o.producto}`,
    fechaFormat: new Date(o.fecha).toLocaleString('es-MX'),
    progress: `${o.porcentaje_avance ?? 0}% (${o.cajas_generadas ?? 0}/${o.numero_cajas} cajas)`,
  }))

  return (
    <Box>
      <Typography variant="h5" mb={2}>Pedidos</Typography>
      <Box sx={{ display: 'flex', justifyContent: 'flex-end', mb: 1 }}>
        <input ref={input} type="file" accept=".xlsx,.xls,.csv" hidden onChange={importFile} />
        <Button startIcon={<UploadFileIcon />} variant="contained" onClick={() => input.current.click()}>
          Importar Excel / CSV
        </Button>
      </Box>
      <DataTable
        title="PEDIDOS"
        rows={rows}
        columns={[
          { key: 'id_pedido', label: 'Pedido' },
          { key: 'amount', label: 'Cantidad / Producto' },
          { key: 'cliente', label: 'Cliente' },
          { key: 'fechaFormat', label: 'Fecha' },
          {
            key: 'estatus',
            label: 'Estatus',
            render: r => (
              <Chip
                size="small"
                label={r.estatus}
                color={r.estatus === 'terminado' ? 'success' : r.estatus === 'progreso' ? 'primary' : 'default'}
              />
            ),
          },
          { key: 'progress', label: 'Avance' },
        ]}
        actions={r => (
          <IconButton color="error" onClick={() => remove(r)} disabled={r.estatus !== 'no iniciada'}>
            <DeleteIcon />
          </IconButton>
        )}
      />
      <Snackbar open={!!notice} autoHideDuration={4000} onClose={() => setNotice('')}>
        <Alert severity={severity} onClose={() => setNotice('')}>{notice}</Alert>
      </Snackbar>
    </Box>
  )
}
