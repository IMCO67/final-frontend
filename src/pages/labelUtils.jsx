import { useEffect, useState } from 'react'
import { Box, Button, Dialog, DialogActions, DialogContent, DialogTitle, TextField, Typography } from '@mui/material'
import { jsPDF } from 'jspdf'

export function printLabelPdf(label, printWindow = null) {
  const pdf = new jsPDF({ unit: 'mm', format: [100, 70] })

  pdf.setFontSize(13)
  pdf.text('ETIQUETA DE PRODUCCIÓN – LAPICERAS BIC', 5, 10)

  pdf.setFontSize(10)
  pdf.text(`Pedido: ${label.id_pedido}`, 5, 22)
  pdf.text(`Cliente: ${label.cliente}`, 5, 30)
  pdf.text(`Producto: ${label.producto}`, 5, 38)
  pdf.text(`Caja: ${label.caja}`, 5, 46)
  pdf.text(`Piezas: ${label.piezas}`, 5, 54)

  if (label.fecha) {
    pdf.setFontSize(8)
    pdf.text(`Fecha: ${new Date(label.fecha).toLocaleString('es-MX')}`, 5, 62)
  }

  pdf.autoPrint()

  const pdfUrl = pdf.output('bloburl')

  if (printWindow && !printWindow.closed) {
    printWindow.location.href = pdfUrl
  } else {
    window.open(pdfUrl, '_blank')
  }
}

export function downloadLabelPdf(label) {
  const pdf = new jsPDF({ unit: 'mm', format: [100, 70] })

  pdf.setFontSize(13)
  pdf.text('ETIQUETA DE PRODUCCIÓN – LAPICERAS BIC', 5, 10)

  pdf.setFontSize(10)
  pdf.text(`Pedido: ${label.id_pedido}`, 5, 22)
  pdf.text(`Cliente: ${label.cliente}`, 5, 30)
  pdf.text(`Producto: ${label.producto}`, 5, 38)
  pdf.text(`Caja: ${label.caja}`, 5, 46)
  pdf.text(`Piezas: ${label.piezas}`, 5, 54)

  if (label.fecha) {
    pdf.setFontSize(8)
    pdf.text(`Fecha: ${new Date(label.fecha).toLocaleString('es-MX')}`, 5, 62)
  }

  pdf.save(`etiqueta-${label.id_etiqueta || 'nueva'}.pdf`)
}

export function LabelDialog({ open, mode, label, onClose, onSave }) {
  const [form, setForm] = useState(label || {})

  useEffect(() => {
    setForm(label || {})
  }, [label])

  if (!label) return null

  const editable = mode === 'edit'

  const field = (key, title, disabledOverride = false) => (
    <TextField
      label={title}
      value={form[key] ?? ''}
      disabled={!editable || disabledOverride}
      onChange={e => setForm({ ...form, [key]: e.target.value })}
    />
  )

  return (
    <Dialog open={open} onClose={onClose} fullWidth maxWidth="xs">
      <DialogTitle>
        {mode === 'view' ? 'Vista de etiqueta' : 'Editar etiqueta'}
      </DialogTitle>

      <DialogContent sx={{ pt: '12px !important' }}>
        <Box sx={{ border: '1px dashed #777', p: 2, mt: 1, display: 'grid', gap: 1.5 }}>
          <Typography align="center" fontWeight={700}>
            ETIQUETA DE PRODUCCIÓN – LAPICERAS BIC
          </Typography>

          {field('id_pedido', 'Pedido')}
          {field('cliente', 'Cliente')}
          {field('producto', 'Producto')}
          {field('caja', 'Caja', true)}
          {field('piezas', 'Piezas')}

          <Typography variant="caption" color="text.secondary">
            Fecha: {label.fecha ? new Date(label.fecha).toLocaleString('es-MX') : 'No disponible'}
          </Typography>
        </Box>
      </DialogContent>

      <DialogActions>
        <Button onClick={onClose}>Cerrar</Button>

        <Button onClick={() => downloadLabelPdf(form)}>
          Descargar PDF
        </Button>

        <Button onClick={() => printLabelPdf(form)}>
          Imprimir
        </Button>

        {editable && (
          <Button
            variant="contained"
            onClick={() =>
              onSave({
                ...form,
                id_pedido: Number(form.id_pedido),
                caja: Number(form.caja),
                piezas: Number(form.piezas),
              })
            }
          >
            Guardar
          </Button>
        )}
      </DialogActions>
    </Dialog>
  )
}
