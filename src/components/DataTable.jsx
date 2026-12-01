import { useMemo, useState } from 'react'
import { Box, FormControl, InputLabel, MenuItem, Pagination, Paper, Select, Table, TableBody, TableCell, TableContainer, TableHead, TableRow, TextField, Typography } from '@mui/material'
import ArrowUpwardIcon from '@mui/icons-material/ArrowUpward'

export default function DataTable({ columns, rows, actions, title }) {
  const [field, setField] = useState(columns[0]?.key || '')
  const [operator, setOperator] = useState('contains')
  const [filter, setFilter] = useState('')
  const [sort, setSort] = useState({ key: '', direction: 'asc' })
  const [page, setPage] = useState(1)
  const pageSize = 6
  const filtered = useMemo(() => {
    let data = rows.filter(row => {
      if (!filter) return true
      const value = String(row[field] ?? '').toLowerCase(), target = filter.toLowerCase()
      return operator === 'equals' ? value === target : value.includes(target)
    })
    if (sort.key) data = [...data].sort((a,b) => String(a[sort.key] ?? '').localeCompare(String(b[sort.key] ?? ''), 'es', { numeric: true }) * (sort.direction === 'asc' ? 1 : -1))
    return data
  }, [rows, field, filter, operator, sort])
  const pages = Math.max(1, Math.ceil(filtered.length / pageSize))
  const visible = filtered.slice((page - 1) * pageSize, page * pageSize)
  return <Box>
    {title && <Typography variant="overline" color="text.secondary">{title}</Typography>}
    <Box sx={{ display: 'flex', justifyContent: 'flex-end', gap: 1.5, my: 3, flexWrap: 'wrap' }}>
      <FormControl size="small" sx={{ minWidth: 150 }}><InputLabel>Columna</InputLabel><Select label="Columna" value={field} onChange={e => { setField(e.target.value); setPage(1) }}>{columns.map(c => <MenuItem key={c.key} value={c.key}>{c.label}</MenuItem>)}</Select></FormControl>
      <FormControl size="small" sx={{ minWidth: 150 }}><InputLabel>Operador</InputLabel><Select label="Operador" value={operator} onChange={e => setOperator(e.target.value)}><MenuItem value="contains">contiene</MenuItem><MenuItem value="equals">equivale a</MenuItem></Select></FormControl>
      <TextField size="small" label="Valor" placeholder="Filtrar valor" value={filter} onChange={e => { setFilter(e.target.value); setPage(1) }} />
    </Box>
    <TableContainer component={Paper} elevation={0}>
      <Table size="small">
        <TableHead><TableRow>{columns.map(c => <TableCell key={c.key} sx={{ fontWeight: 700, whiteSpace: 'nowrap' }}><Box onClick={() => setSort(s => ({ key: c.key, direction: s.key === c.key && s.direction === 'asc' ? 'desc' : 'asc' }))} sx={{ display: 'inline-flex', alignItems: 'center', gap: .5, cursor: 'pointer' }}>{c.label}{sort.key === c.key && <ArrowUpwardIcon sx={{ fontSize: 15, transform: sort.direction === 'desc' ? 'rotate(180deg)' : 'none' }} />}</Box></TableCell>)}{actions && <TableCell sx={{ fontWeight: 700 }}>ACCIÓN</TableCell>}</TableRow></TableHead>
        <TableBody>{visible.map((row, i) => <TableRow hover key={row._id ?? row.id ?? i}>{columns.map(c => <TableCell key={c.key}>{c.render ? c.render(row) : row[c.key]}</TableCell>)}{actions && <TableCell sx={{ whiteSpace: 'nowrap' }}>{actions(row)}</TableCell>}</TableRow>)}
          {!visible.length && <TableRow><TableCell colSpan={columns.length + (actions ? 1 : 0)} align="center">No se encontraron registros</TableCell></TableRow>}
        </TableBody>
      </Table>
    </TableContainer>
    <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', mt: 2 }}><Typography color="text.secondary" fontSize={13}>{filtered.length} registros</Typography><Pagination count={pages} page={page} onChange={(_, p) => setPage(p)} color="primary" /></Box>
  </Box>
}
