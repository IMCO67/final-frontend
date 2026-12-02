import { useState } from 'react'
import { Alert, Box, Button, IconButton, Snackbar, Typography } from '@mui/material'
import DeleteIcon from '@mui/icons-material/Delete'
import EditIcon from '@mui/icons-material/Edit'
import VisibilityIcon from '@mui/icons-material/Visibility'
import PrintIcon from '@mui/icons-material/Print'
import DownloadIcon from '@mui/icons-material/Download'
import DataTable from '../components/DataTable'
import { useAuth } from '../context/AuthContext'
import { useData } from '../context/DataContext'
import { apiDownloadExcel, apiFetch } from '../services/api'
import { LabelDialog, printLabelPdf } from './labelUtils'

export default function Reprints() {
  const { user } = useAuth()
  const { labels, refreshLabels, refreshOrders } = useData()
  const [selected, setSelected] = useState(null)
  const [mode, setMode] = useState('view')
  const [notice, setNotice] = useState('')
  const [severity, setSeverity] = useState('info')

  const mine = labels
    .filter(l => String(l.operador?.numero_empleado ?? l.operador) === String(user?.numero_empleado))
    .map(l => ({
      ...l,
      fechaFormat: new Date(l.fecha).toLocaleString('es-MX'),
    }))

  const open = (r, m) => {
    setSelected(r)
    setMode(m)
  }

  const handleReprint = async r => {
    const printWindow = window.open('', '_blank')

    try {
      const res = await apiFetch(`/etiquetas/${r._id}/reimprimir`, {
        method: 'POST',
      })

      const etiqueta = res.etiqueta || r

      printLabelPdf(etiqueta, printWindow)

      setSeverity('success')
      setNotice('Reimpresión correcta y registrada.')
    } catch (err) {
      printWindow?.close()
      setSeverity('error')
      setNotice(err.message)
    }
  }

  const handleSave = async next => {
    try {
      await apiFetch(`/etiquetas/${next._id}`, {
        method: 'PUT',
        body: JSON.stringify({
          id_pedido: next.id_pedido,
          cliente: next.cliente,
          producto: next.producto,
          piezas: next.piezas,
        }),
      })

      await Promise.all([refreshLabels(), refreshOrders()])

      setSelected(null)
      setSeverity('success')
      setNotice('Etiqueta actualizada.')
    } catch (err) {
      setSeverity('error')
      setNotice(err.message)
    }
  }

  const handleDelete = async r => {
    try {
      await apiFetch(`/etiquetas/${r._id}`, {
        method: 'DELETE',
      })

      await Promise.all([refreshLabels(), refreshOrders()])

      setSeverity('success')
      setNotice('Etiqueta eliminada del turno.')
    } catch (err) {
      setSeverity('error')
      setNotice(err.message)
    }
  }

  return (
    <Box>
      <Box sx={{ display: 'flex', justifyContent: 'space-between', mb: 2 }}>
        <Typography variant="h5">Reimpresiones</Typography>

        <Button
          startIcon={<DownloadIcon />}
          onClick={() => apiDownloadExcel('/etiquetas/reporte-turno?formato=excel', 'reporte-de-turno.xlsx')}
        >
          Reporte del turno
        </Button>
      </Box>

      <DataTable
        title="ETIQUETAS DE MI TURNO"
        rows={mine}
        columns={[
          { key: 'id_pedido', label: 'Pedido' },
          { key: 'piezas', label: 'Piezas' },
          { key: 'producto', label: 'Producto' },
          { key: 'cliente', label: 'Cliente' },
          { key: 'caja', label: 'Caja' },
          { key: 'fechaFormat', label: 'Fecha' },
        ]}
        actions={r => (
          <>
            <IconButton onClick={() => handleReprint(r)}>
              <PrintIcon color="error" />
            </IconButton>

            <IconButton color="primary" onClick={() => open(r, 'edit')}>
              <EditIcon />
            </IconButton>

            <IconButton onClick={() => open(r, 'view')}>
              <VisibilityIcon />
            </IconButton>

            <IconButton color="error" onClick={() => handleDelete(r)}>
              <DeleteIcon />
            </IconButton>
          </>
        )}
      />

      <Typography variant="body2" color="text.secondary" mt={2}>
        El reporte exporta las etiquetas generadas por este empleado y el avance de los pedidos trabajados en el turno.
      </Typography>

      <LabelDialog
        open={!!selected}
        mode={mode}
        label={selected}
        onClose={() => setSelected(null)}
        onSave={handleSave}
      />

      <Snackbar
        open={!!notice}
        autoHideDuration={3000}
        onClose={() => setNotice('')}
      >
        <Alert severity={severity} onClose={() => setNotice('')}>
          {notice}
        </Alert>
      </Snackbar>
    </Box>
  )
}
