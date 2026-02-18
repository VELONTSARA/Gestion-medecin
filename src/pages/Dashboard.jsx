import React from 'react';
import { useLocation, useNavigate, Routes, Route } from 'react-router-dom';

import ChevronLeftIcon from '@mui/icons-material/ChevronLeft';
import MenuIcon from '@mui/icons-material/Menu';
import DashboardIcon from '@mui/icons-material/Dashboard';
import BarChartIcon from '@mui/icons-material/BarChart';
import Diversity1Icon from '@mui/icons-material/Diversity1';

import {
  AppBar,
  Box,
  Toolbar,
  Typography,
  IconButton,
  Drawer,
  List,
  ListItem,
  ListItemIcon,
  ListItemText,
  CssBaseline,
  Tooltip,
} from '@mui/material';

import Affichage from '../components/Affichage';
import Camembert from '../components/Camembert';
import Dash from '../components/Dash';

const drawerWidth = 230;
const drawerCollapsedWidth = 60;

const Dashboard = () => {
  const [open, setOpen] = React.useState(true);
  const navigate = useNavigate();
  const location = useLocation();

  const menuItems = [
    { text: 'Accueil', icon: <DashboardIcon />, path: '/dashboard' },
    { text: 'Liste Médecin', icon: <Diversity1Icon />, path: '/list' },
    { text: 'Histogramme Prestation', icon: <BarChartIcon />, path: '/chart' },
  ];

  return (
    <Box sx={{ display: 'flex' }}>
      <CssBaseline />

      <AppBar position="fixed" sx={{ zIndex: (theme) => theme.zIndex.drawer + 1, height: '60px', pt: 1 }}>
        <Toolbar variant="dense">
          <IconButton
            edge="start"
            color="inherit"
            aria-label="menu"
            onClick={() => setOpen(!open)}
            sx={{ mr: 2 }}
          >
            {open ? <ChevronLeftIcon /> : <MenuIcon />}
          </IconButton>
          <Typography variant="h5" sx={{
            color: 'white',
            fontWeight: 'bold',
            fontSize: '1.7rem',
            textShadow: '1px 1px 2px rgba(0,0,0,0.2)',
            letterSpacing: '1px',
            textTransform: 'uppercase',
          }}>
            Médecin
          </Typography>
        </Toolbar>
      </AppBar>

      <Drawer
        variant="permanent"
        open={open}
        sx={{
          width: open ? drawerWidth : drawerCollapsedWidth,
          flexShrink: 0,
          '& .MuiDrawer-paper': {
            width: open ? drawerWidth : drawerCollapsedWidth,
            boxSizing: 'border-box',
            overflowX: 'hidden',
            transition: 'width 0.3s',
            backgroundColor: 'grey',
          },
        }}
      >
        <Toolbar />
        <List>
          {menuItems.map(({ text, icon, path }) => (
            <ListItem
              key={path}
              button
              onClick={() => navigate(path)}
              sx={{
                cursor: 'pointer',
                backgroundColor: location.pathname === path ? 'white' : 'transparent',
                borderTopLeftRadius: 20,
                borderBottomLeftRadius: 20,
                color: location.pathname === path ? 'black' : 'white',
                fontWeight: 'bold',
                fontSize: '1.9rem',
                textShadow: '1px 1px 2px rgba(0,0,0,0.2)',
                letterSpacing: '1px',
                textTransform: 'uppercase',
                '&:hover': {
                  backgroundColor: location.pathname === path ? 'white' : '#a9a9a9',
                },
                mx: 1,
                my: 0.5,
              }}
            >
              <Tooltip title={!open ? text : ''} placement="right">
                <ListItemIcon>{icon}</ListItemIcon>
              </Tooltip>
              {open && <ListItemText primary={text} />}
            </ListItem>
          ))}
        </List>
      </Drawer>

      <Box component="main" sx={{ flexGrow: 1, px: 4, py: 0, transition: 'margin 0.3s' }}>
        <Toolbar />
        <Box sx={{ mt: 2 }}>
          <Routes>
            <Route path="/" element={<Dash />} />
            <Route path="/dashboard" element={<Dash />} />
            <Route path="/list" element={<Affichage />} />
            <Route path="/chart" element={<Camembert />} />
          </Routes>
        </Box>
      </Box>
    </Box>
  );
};

export default Dashboard;
