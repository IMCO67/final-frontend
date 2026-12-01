import { useState } from 'react'
import { Alert, Box, Button, Chip, Dialog, DialogActions, DialogContent, DialogTitle, IconButton, MenuItem, Snackbar, TextField, Typography } from '@mui/material'
import DeleteIcon from '@mui/icons-material/Delete'
import EditIcon from '@mui/icons-material/Edit'
import AddIcon from '@mui/icons-material/Add'
import DataTable from '../components/DataTable'
import { useData } from '../context/DataContext'
import { apiFetch } from '../services/api'

const empty = { _id: null, numero_empleado: '', nombre: '', apellido: '', turno: 'Matutino', rol: 'Operador', password: '', correo: '' }

export default function Employees() {
  const { employees, refreshEmployees } = useData()
  const [open, setOpen] = useState(false)
  const [form, setForm] = useState(empty)
  const [notice, setNotice] = useState('')
  const [severity, setSeverity] = useState('info')

  const showMsg = (msg, sev = 'info') => {
    setNotice(msg)
    setSeverity(sev)
  }

  const change = e => setForm({ ...form, [e.target.name]: e.target.value })

  const save = async () => {
    if (!form.numero_empleado || !form.nombre.trim() || !form.apellido.trim()) {
      showMsg('Completa número de empleado, nombre y apellido.', 'warning')
      return
    }
    if (!form._id && !form.password.trim()) {
      showMsg('La contraseña es obligatoria para nuevos empleados.', 'warning')
      return
    }

    try {
      const payload = {
        numero_empleado: Number(form.numero_empleado),
        nombre: form.nombre.trim(),
        apellido: form.apellido.trim(),
        turno: form.turno,
        rol: form.rol,
        ...(form.correo?.trim() ? { correo: form.correo.trim() } : { correo: '' }),
        ...(form.password?.trim() ? { password: form.password.trim() } : {}),
      }

      if (form._id) {
        await apiFetch(`/empleados/${form._id}`, {
          method: 'PUT',
          body: JSON.stringify(payload),
        })
        showMsg('Empleado actualizado correctamente.', 'success')
      } else {
        await apiFetch('/empleados', {
          method: 'POST',
          body: JSON.stringify(payload),
        })
        showMsg('Empleado creado correctamente.', 'success')
      }

      await refreshEmployees()
      setOpen(false)
      setForm(empty)
    } catch (err) {
      showMsg(err.message, 'error')
    }
  }

  const edit = row => {
    setForm({ ...row, password: '', correo: row.correo || '' })
    setOpen(true)
  }

  const remove = async row => {
    try {
      await apiFetch(`/empleados/${row._id}`, { method: 'DELETE' })
      await refreshEmployees()
      showMsg('Empleado eliminado.', 'success')
    } catch (err) {
      showMsg(err.message, 'error')
    }
  }

  return (
    <Box>
      <Box sx={{ display: 'flex', justifyContent: 'space-between', mb: 2 }}>
        <Typography variant="h5">Empleados</Typography>
        <Button startIcon={<AddIcon />} variant="contained" onClick={() => { setForm(empty); setOpen(true) }}>
          Agregar empleado
        </Button>
      </Box>
      <DataTable
        title="EMPLEADOS"
        rows={employees}
        columns={[
          { key: 'numero_empleado', label: 'Nº de empleado' },
          { key: 'nombre', label: 'Nombre' },
          { key: 'apellido', label: 'Apellido' },
          { key: 'turno', label: 'Turno', render: r => <Chip size="small" label={r.turno} /> },
          { key: 'rol', label: 'Rol' },
        ]}
        actions={r => (
          <>
            <IconButton color="error" onClick={() => remove(r)}><DeleteIcon /></IconButton>
            <IconButton color="primary" onClick={() => edit(r)}><EditIcon /></IconButton>
          </>
        )}
      />
      <Dialog open={open} onClose={() => setOpen(false)} fullWidth maxWidth="sm">
        <DialogTitle>{form._id ? 'Editar empleado' : 'Agregar empleado'}</DialogTitle>
        <DialogContent sx={{ display: 'grid', gap: 2, pt: '12px !important' }}>
          <TextField name="numero_empleado" type="number" label="Número de empleado" value={form.numero_empleado} onChange={change} required />
          <TextField name="nombre" label="Nombre" value={form.nombre} onChange={change} required />
          <TextField name="apellido" label="Apellido" value={form.apellido} onChange={change} required />
          <TextField select name="turno" label="Turno" value={form.turno} onChange={change}>
            <MenuItem value="Matutino">Matutino</MenuItem>
            <MenuItem value="Vespertino">Vespertino</MenuItem>
            <MenuItem value="Nocturno">Nocturno</MenuItem>
          </TextField>
          <TextField select name="rol" label="Rol" value={form.rol} onChange={change}>
            <MenuItem value="Operador">Operador</MenuItem>
            <MenuItem value="Administrador">Administrador</MenuItem>
          </TextField>
          <TextField name="correo" label="Correo (opcional, para Google)" value={form.correo} onChange={change} />
          <TextField
            name="password"
            type="password"
            label={form._id ? 'Nueva contraseña (dejar vacío para no cambiar)' : 'Contraseña'}
            value={form.password}
            onChange={change}
          />
        </DialogContent>
        <DialogActions>
          <Button onClick={() => setOpen(false)}>Cancelar</Button>
          <Button variant="contained" onClick={save}>Guardar</Button>
        </DialogActions>
      </Dialog>
      <Snackbar open={!!notice} autoHideDuration={3500} onClose={() => setNotice('')}>
        <Alert severity={severity} onClose={() => setNotice('')}>{notice}</Alert>
      </Snackbar>
    </Box>
  )
}
