import { useState } from 'react'
import { Box, Button, IconButton, Snackbar, Alert, Typography } from '@mui/material'
import DeleteIcon from '@mui/icons-material/Delete'
import EditIcon from '@mui/icons-material/Edit'
import VisibilityIcon from '@mui/icons-material/Visibility'
import PrintIcon from '@mui/icons-material/Print'
import DownloadIcon from '@mui/icons-material/Download'
import DataTable from '../components/DataTable'
import { useData } from '../context/DataContext'
import { apiDownloadExcel, apiFetch } from '../services/api'
import { LabelDialog, printLabelPdf } from './labelUtils'

export default function Labels() {
  const { labels, refreshLabels, refreshOrders } = useData()
  const [selected, setSelected] = useState(null)
  const [mode, setMode] = useState('view')
  const [notice, setNotice] = useState('')
  const [severity, setSeverity] = useState('info')

  const open = (row, action) => {
    setSelected(row)
    setMode(action)
  }

  const handleReprint = async row => {
    const printWindow = window.open('', '_blank')

    try {
      const res = await apiFetch(`/etiquetas/${row._id}/reimprimir`, {
        method: 'POST',
      })

      const etiqueta = res.etiqueta || row

      printLabelPdf(etiqueta, printWindow)

      setSeverity('success')
      setNotice('Reimpresión registrada. Se abrió el PDF para imprimir.')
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

  const handleDelete = async row => {
    try {
      await apiFetch(`/etiquetas/${row._id}`, {
        method: 'DELETE',
      })

      await Promise.all([refreshLabels(), refreshOrders()])

      setSeverity('success')
      setNotice('Etiqueta eliminada.')
    } catch (err) {
      setSeverity('error')
      setNotice(err.message)
    }
  }

  const rows = labels.map(l => ({
    ...l,
    fechaFormat: new Date(l.fecha).toLocaleString('es-MX'),
  }))

  const columns = [
    { key: 'id_etiqueta', label: 'ID de etiqueta' },
    { key: 'id_pedido', label: 'Pedido' },
    { key: 'cliente', label: 'Cliente' },
    { key: 'producto', label: 'Producto' },
    { key: 'caja', label: 'Caja' },
    { key: 'fechaFormat', label: 'Fecha' },
  ]

  return (
    <Box>
      <Box sx={{ display: 'flex', justifyContent: 'space-between', mb: 2 }}>
        <Typography variant="h5">Etiquetas</Typography>

        <Button
          startIcon={<DownloadIcon />}
          onClick={() =>
            apiDownloadExcel('/etiquetas/exportar', 'etiquetas_bic.xlsx')
          }
        >
          Exportar Excel
        </Button>
      </Box>

      <DataTable
        title="ETIQUETAS"
        rows={rows}
        columns={columns}
        actions={r => (
          <>
            <IconButton onClick={() => handleReprint(r)}>
              <PrintIcon />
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
