import { useState } from 'react'
import { Outlet, useLocation, useNavigate } from 'react-router-dom'
import { AppBar, Avatar, Box, Divider, Drawer, IconButton, List, ListItemButton, ListItemText, Toolbar, Typography, Menu, MenuItem } from '@mui/material'
import MenuIcon from '@mui/icons-material/Menu'
import MoreVertIcon from '@mui/icons-material/MoreVert'
import PersonIcon from '@mui/icons-material/Person'
import { useAuth } from '../context/AuthContext'

const drawerWidth = 280
export default function Dashboard() {
  const { user, logout } = useAuth()
  const [mobileOpen, setMobileOpen] = useState(true)
  const [anchor, setAnchor] = useState(null)
  const navigate = useNavigate(), location = useLocation()
  const items = user.role === 'Administrador'
    ? [{ label: 'Pedidos', path: '/pedidos' }, { label: 'Empleados', path: '/empleados' }, { label: 'Etiquetas', path: '/etiquetas' }]
    : [{ label: 'Generar etiqueta', path: '/generar-etiqueta' }, { label: 'Reimpresiones', path: '/reimpresiones' }]
  const drawer = <Box sx={{ width: drawerWidth }}>
    <Box sx={{ display: 'flex', alignItems: 'center', gap: 2, p: 2, pt: 3 }}>
      <Avatar sx={{ bgcolor: '#777', width: 36, height: 36 }}><PersonIcon /></Avatar>
      <Box>
        <Typography fontSize={20} lineHeight={1.2}>{user.name}</Typography>
        <Typography color="text.secondary" fontSize={13}>Usuario {user.role} · {user.turno}</Typography>
      </Box>
    </Box>
    <Divider />
    <List sx={{ p: 0 }}>{items.map(item => <ListItemButton key={item.path} selected={location.pathname === item.path} onClick={() => navigate(item.path)} sx={{ borderBottom: '1px solid #e0e0e0', py: 1.5 }}>
      <ListItemText primary={item.label} primaryTypographyProps={{ fontSize: 18 }} />
    </ListItemButton>)}</List>
  </Box>
  return <Box sx={{ display: 'flex', minHeight: '100vh' }}>
    <AppBar position="fixed" sx={{ zIndex: 1201 }}>
      <Toolbar sx={{ minHeight: '52px !important' }}>
        <IconButton color="inherit" edge="start" onClick={() => setMobileOpen(!mobileOpen)}><MenuIcon /></IconButton>
        <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 1.5, flexGrow: 1 }}>
          <Box component="img" src="/logo_BIC.png" alt="Logo BIC" sx={{ height: 40, objectFit: 'contain', borderRadius: 1 }} />
          <Typography sx={{ fontSize: 22 }}>Control de Etiquetas</Typography>
        </Box>
        <IconButton color="inherit" onClick={e => setAnchor(e.currentTarget)}><MoreVertIcon /></IconButton>
        <Menu anchorEl={anchor} open={Boolean(anchor)} onClose={() => setAnchor(null)}><MenuItem onClick={() => { setAnchor(null); logout(); navigate('/login') }}>Cerrar sesión</MenuItem></Menu>
      </Toolbar>
    </AppBar>
    <Drawer variant="persistent" open={mobileOpen} sx={{ width: mobileOpen ? drawerWidth : 0, flexShrink: 0, '& .MuiDrawer-paper': { width: drawerWidth, boxSizing: 'border-box', top: 52, height: 'calc(100% - 52px)' } }}>{drawer}</Drawer>
    <Box component="main" sx={{ flexGrow: 1, p: { xs: 2, md: 3 }, mt: '52px', minWidth: 0 }}>
      <Outlet />
    </Box>
  </Box>
}
