
import React, { useEffect, useState } from 'react';

// Librairies
import axios from 'axios';
import PropTypes from 'prop-types';
import CheckCircleOutlineIcon from '@mui/icons-material/CheckCircleOutline';
// Material UI - composants
import {
  Box,
  IconButton,
  Paper,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableFooter,
  TableHead,
  TablePagination,
  TableRow,
  Tooltip,
  Typography
} from '@mui/material';
import {
 
  TextField,
  Stack,
  
} from '@mui/material';

import {
  Dialog, DialogActions, DialogContent, DialogContentText,
  DialogTitle, Button
} from '@mui/material';
import WarningAmberIcon from '@mui/icons-material/WarningAmber';


import { useTheme } from '@mui/material/styles';

// 🎨 Material UI - icônes
import EditIcon from '@mui/icons-material/Edit';
import DeleteIcon from '@mui/icons-material/Delete';
import FirstPageIcon from '@mui/icons-material/FirstPage';
import KeyboardArrowLeft from '@mui/icons-material/KeyboardArrowLeft';
import KeyboardArrowRight from '@mui/icons-material/KeyboardArrowRight';
import LastPageIcon from '@mui/icons-material/LastPage';
import PersonAddAltIcon from '@mui/icons-material/PersonAddAlt';

// 🧩 Composants personnalisés
import Formulaire from './Formulaire';


// 👉 Composant pour la pagination personnalisée
function TablePaginationActions(props) {
  const theme = useTheme();
  const { count, page, rowsPerPage, onPageChange } = props;

  const handleFirstPageButtonClick = (event) => {
    onPageChange(event, 0);
  };

  const handleBackButtonClick = (event) => {
    onPageChange(event, page - 1);
  };

  const handleNextButtonClick = (event) => {
    onPageChange(event, page + 1);
  };

  const handleLastPageButtonClick = (event) => {
    onPageChange(event, Math.max(0, Math.ceil(count / rowsPerPage) - 1));
  };

  return (
    <Box sx={{ flexShrink: 0, ml: 2.5 }}>
      <IconButton onClick={handleFirstPageButtonClick} disabled={page === 0}>
        {theme.direction === 'rtl' ? <LastPageIcon /> : <FirstPageIcon />}
      </IconButton>
      <IconButton onClick={handleBackButtonClick} disabled={page === 0}>
        {theme.direction === 'rtl' ? <KeyboardArrowRight /> : <KeyboardArrowLeft />}
      </IconButton>
      <IconButton
        onClick={handleNextButtonClick}
        disabled={page >= Math.ceil(count / rowsPerPage) - 1}
      >
        {theme.direction === 'rtl' ? <KeyboardArrowLeft /> : <KeyboardArrowRight />}
      </IconButton>
      <IconButton
        onClick={handleLastPageButtonClick}
        disabled={page >= Math.ceil(count / rowsPerPage) - 1}
      >
        {theme.direction === 'rtl' ? <FirstPageIcon /> : <LastPageIcon />}
      </IconButton>
    </Box>
  );
}

TablePaginationActions.propTypes = {
  count: PropTypes.number.isRequired,
  onPageChange: PropTypes.func.isRequired,
  page: PropTypes.number.isRequired,
  rowsPerPage: PropTypes.number.isRequired,
};

// Composant principal
const Affichage = () => {
  const [openDialog, setOpenDialog] = useState(false);
const [idToDelete, setIdToDelete] = useState(null);

const [openSuccess, setOpenSuccess] = useState(false);

  const [medecin, setMedecins] = useState([]);
  const [selected, setSelected] = useState(null);
  const [pres, setPres] = useState([]);
  const [form, setForm] = useState(false);

  const [page, setPage] = useState(0);
  const [rowsPerPage, setRowsPerPage] = useState(5);

  const handleOpenDialog = (numed) => {
    setIdToDelete(numed);
    setOpenDialog(true);
  };
  

  // Récupération des données
  const fetchMed = async () => {
    try {
      const response = await axios.get('http://localhost:5000/select');
      setMedecins(response.data);
    } catch (error) {
      console.error(error);
    }
  };

  useEffect(() => {
    fetchMed();
  }, []);

  // Calculs prestation
  useEffect(() => {
    const prestations = medecin.map(m => m.nb_jour * m.taux_journalier);
    const total = prestations.reduce((acc, val) => acc + val, 0);
    const max = prestations.length > 0 ? Math.max(...prestations) : 0;
    const min = prestations.length > 0 ? Math.min(...prestations) : 0;
    setPres({ total, max, min });
  }, [medecin]);

 
  const handleConfirmDelete = async () => {
    try {
      await axios.delete(`http://localhost:5000/delete/${idToDelete}`);
      
      setMedecins(prev => prev.filter(m => m.numed !== idToDelete));
      setOpenSuccess(true); // Ouvrir la boîte de succès
      setTimeout(() => {
        setOpenSuccess(false); // Fermer automatiquement après 3s
        onClos();
        
      }, 3000);
    } catch (error) {
      console.error(error);
    } finally {
      setOpenDialog(false);
      setIdToDelete(null);
    }
  };
  

  const handleChangePage = (event, newPage) => {
    setPage(newPage);
  };

  const handleChangeRowsPerPage = (event) => {
    setRowsPerPage(parseInt(event.target.value, 10));
    setPage(0);
  };

  const emptyRows = page > 0 ? Math.max(0, (1 + page) * rowsPerPage - medecin.length) : 0;

  return (
    <>
    <Dialog open={openSuccess} PaperProps={{
    sx: {
      minWidth: 300,
      textAlign: 'center',
      px: 4,
      py: 3
    }
  }}
  sx={{
    '& .MuiDialog-paper': {
      borderRadius: 3,
      boxShadow: 10,
      bgcolor: 'white',
    },
    zIndex: (theme) => theme.zIndex.modal + 2 // Assure que c’est au-dessus du formulaire
  }}>
        <DialogTitle sx={{ textAlign: 'center', pt: 3 }}>
          <CheckCircleOutlineIcon sx={{ fontSize: 60, color: 'green' }} />
        </DialogTitle>
        <DialogContent>
          <Typography variant="h6" sx={{ textAlign: 'center', mb: 2 }}>
            Suppression réussie !
          </Typography>
        </DialogContent>
      </Dialog>
      {/* Titre et bouton d'ajout */}
      <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 2, mt: 9 }}>
        <Typography variant="h5" sx={{
        color: '#1976d2',           // Bleu MUI
        fontWeight: 'bold',         // Texte en gras
        fontSize: '1.7rem',         // Taille de police un peu plus grande
        textShadow: '1px 1px 2px rgba(0,0,0,0.2)', // Légère ombre
        letterSpacing: '1px',       // Espacement des lettres
        textTransform: 'uppercase', // Majuscules stylisées
        }}>Liste Médecin</Typography>
        <Tooltip title="Ajouter un médecin">
          <IconButton onClick={() => setForm(true)}>
            <PersonAddAltIcon sx={{ cursor: 'pointer', fontSize: 40, color: 'blue' }} />
          </IconButton>
        </Tooltip>
      </Box>

      {/* Tableau */}
      <TableContainer component={Paper}>
        <Table sx={{ minWidth: 500 }} aria-label="custom pagination table">
          <TableHead sx={{ backgroundColor: '#1976d2' }}>
            <TableRow >
            <TableCell sx={{textAlign: 'center', color: 'white', fontWeight: 'bold', fontSize: '1rem', borderRight: '1px solid #ddd' }}>Nom</TableCell>
            <TableCell sx={{textAlign: 'center', color: 'white', fontWeight: 'bold', fontSize: '1rem', borderRight: '1px solid #ddd' }}>Nombre jours (Jour)</TableCell>
            <TableCell sx={{textAlign: 'center', color: 'white', fontWeight: 'bold', fontSize: '1rem', borderRight: '1px solid #ddd' }}>Taux journalier (AR)</TableCell>
            <TableCell sx={{textAlign: 'center', color: 'white', fontWeight: 'bold', fontSize: '1rem', borderRight: '1px solid #ddd' }}>Prestation (AR)</TableCell>
            <TableCell sx={{textAlign: 'center', color: 'white', fontWeight: 'bold', fontSize: '1rem', borderRight: '1px solid #ddd' }}>Actions</TableCell>
            </TableRow>
          </TableHead>

          <TableBody >
            {(rowsPerPage > 0
              ? medecin.slice(page * rowsPerPage, page * rowsPerPage + rowsPerPage)
              : medecin
            ).map((med, index) => (
              <TableRow key={med.numed}  sx={{ backgroundColor: index % 2 === 0 ? 'white' : '#f5f5f5',  }}>
                <TableCell sx={{ fontSize: '1rem', padding: '10px',textAlign: 'center' }}>{med.nom}</TableCell>
                <TableCell sx={{ fontSize: '1rem', padding: '8px',textAlign: 'center' }}>{med.nb_jour}</TableCell>
                <TableCell sx={{ fontSize: '1rem', padding: '8px', textAlign: 'center' }}>
                 {new Intl.NumberFormat('fr-FR', { style: 'decimal', minimumFractionDigits: 2, maximumFractionDigits: 2 }).format(med.taux_journalier)}
                </TableCell>
                <TableCell sx={{ fontSize: '1rem', padding: '8px', textAlign: 'center' }}>
                 {new Intl.NumberFormat('fr-FR', { style: 'decimal', minimumFractionDigits: 2, maximumFractionDigits: 2 }).format(med.nb_jour * med.taux_journalier)}
                </TableCell>
                <TableCell align="left" sx={{ fontSize: '0.95rem', padding: '8px', textAlign: 'center' }}>
                  <Tooltip title="Modifier">
                    <IconButton
                      onClick={() => {
                        setSelected(med);
                        setForm(true);
                      }}
                    sx={{color: 'blue'}}
                    >
                      <EditIcon />
                    </IconButton>
                  </Tooltip>
                  <Tooltip title="Supprimer">
                    <IconButton onClick={() => handleOpenDialog(med.numed)}>
                    <DeleteIcon sx={{ color: 'red' }} />
                    </IconButton>
                 </Tooltip>

                </TableCell>
              </TableRow>
            ))}
          </TableBody>

          {/* Footer avec statistiques et pagination */}
          <TableFooter sx={{ backgroundColor: 'rgb(200, 196, 196)' }}>
            <TableRow sx={{ fontSize: '3rem', padding: '8px' }} >
            <TableCell colSpan={3} sx={{ padding: 0 }}>
              <Typography
              
                variant="body2"
                sx={{
                  fontSize: '0.85rem',
                  fontWeight: 'bold',
                  color: '#333',
                  py: 2.5,
                  display: 'flex',
                  justifyContent: 'space-between',
                  gap: 4,
                  
                }}
              >
                <span><u>Prestation totale</u>   : {new Intl.NumberFormat('fr-FR', { style: 'decimal', maximumFractionDigits: 2, minimumFractionDigits: 2, }).format(pres.total)} AR</span>
                <span><u>Prestation maximale</u> : {new Intl.NumberFormat('fr-FR', { style: 'decimal', maximumFractionDigits: 2, minimumFractionDigits: 2, }).format(pres.max)} AR</span>
                <span><u>Prestation minimale</u> : {new Intl.NumberFormat('fr-FR', { style: 'decimal', maximumFractionDigits: 2, minimumFractionDigits: 2, }).format(pres.min)} AR</span>
              </Typography></TableCell>

              <TablePagination
                rowsPerPageOptions={[5, 10, 25, { label: 'Tout', value: -1 }]}
                sx={{ borderTop: '1px solid #ccc', px: 2 }}
                colSpan={4}
                count={medecin.length}
                rowsPerPage={rowsPerPage}
                page={page}
                onPageChange={handleChangePage}
                onRowsPerPageChange={handleChangeRowsPerPage}
                ActionsComponent={TablePaginationActions}
                labelRowsPerPage="Lignes par page :"
                labelDisplayedRows={({ from, to, count }) =>
                  `${from}-${to} sur ${count !== -1 ? count : `plus de ${to}`}`
                }
              />
            </TableRow>
          </TableFooter>
        </Table>
      </TableContainer>
<Dialog
  open={openDialog}
  onClose={() => setOpenDialog(false)}
>
  <DialogTitle>
  
  <WarningAmberIcon sx={{ fontSize: 50, color: 'orange' }} />
  </DialogTitle>
  <DialogContent>
    <DialogContentText>
      Es-tu sûr de vouloir supprimer ce médecin "{idToDelete}" ?
    </DialogContentText>
  </DialogContent>
  <DialogActions spacing={2}>
    
    <Button onClick={() => setOpenDialog(false)} color="primary">
      Annuler
    </Button>
    <Button onClick={handleConfirmDelete} color="error" variant="contained">
      Supprimer
    </Button>
  </DialogActions>
</Dialog>


      {/* Formulaire */}
      {form && (
        <Formulaire
          aff1={fetchMed}
          onForm={form}
          onClos={() => setForm(false)}
          onMe={selected}
          onClear={() => setSelected(null)}
        />
      )}
    </>
  );
};

export default Affichage;
