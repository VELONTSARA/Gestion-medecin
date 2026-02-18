import React, { useState, useEffect } from 'react';
import {
  Box,
  TextField,
  Stack,
  Typography,
  Button,
  Dialog,
  DialogTitle,
  DialogContent
} from '@mui/material';
import axios from 'axios';
import CheckCircleOutlineIcon from '@mui/icons-material/CheckCircleOutline';

const Formulaire = ({ onClos, onMe, onClear, aff1, onForm }) => {
  const [value, setValues] = useState({
    nom: '',
    nbjr: '',
    taux: ''
  });

  const [openSuccess, setOpenSuccess] = useState(false);

  useEffect(() => {
    if (onMe) {
      setValues({
        nom: onMe.nom || '',
        nbjr: onMe.nb_jour || '',
        taux: onMe.taux_journalier || ''
      });
    } else {
      setValues({ nom: '', nbjr: '', taux: '' });
    }
  }, [onMe]);

  const handleChange = (event) => {
    const { name, value } = event.target;
    setValues((prev) => ({
      ...prev,
      [name]: value
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!value.nom || !value.nbjr || !value.taux) {
      console.log('Veuillez remplir tous les champs');
      return;
    }

    try {
      const api = onMe
        ? `http://localhost:5000/update/${onMe.numed}`
        : 'http://localhost:5000/insert';

      const data = {
        nom: value.nom,
        nb_jour: value.nbjr,
        taux_journalier: value.taux
      };

      const response = onMe
        ? await axios.put(api, data)
        : await axios.post(api, data);

      if (aff1) aff1();

      setOpenSuccess(true); // Ouvrir la boîte de succès
      setTimeout(() => {
        setOpenSuccess(false); // Fermer automatiquement après 3s
        onClos();
        if (onClear) onClear();
      }, 3000);
    } catch (error) {
      console.error("Erreur lors de l'envoi du formulaire", error);
      alert('Une erreur est survenue. Veuillez réessayer.');
    }
  };

  const annul = () => {
    onClos();
    if (onClear) onClear();
  };
  const valide = value.nom !== '' && value.nbjr !== '' && value.taux !== '';

  return (
    <>
      {/* ✅ Boîte de succès */}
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
            {onMe ? 'Modification réussie !' : 'Insertion réussie !'}
          </Typography>
        </DialogContent>
      </Dialog>

      {/* ✅ Formulaire principal */}
      {onForm && (
        <Box
          sx={{
            position: 'fixed',
            top: 0,
            left: 0,
            height: '100vh',
            width: '100vw',
            bgcolor: 'rgba(0, 0, 0, 0.5)',
            zIndex: (theme) => theme.zIndex.modal + 1,
            display: 'flex',
            justifyContent: 'center',
            alignItems: 'center'
          }}
        >
          <Box
            component="form"
            onSubmit={handleSubmit}
            sx={{
              backgroundColor: '#fff',
              borderRadius: 2,
              boxShadow: 8,
              p: 4,
              minWidth: 300,
              width: 400
            }}
          >
            <Typography variant="h5" align="center" sx={{ mb: 2 }}>
              <strong>{onMe ? 'Modifier' : 'Ajouter'} un Médecin</strong>
            </Typography>

            <TextField
              label="Nom"
              fullWidth
              margin="normal"
              name="nom"
              value={value.nom.trim()}
              onChange={handleChange}
            />
            <TextField
              label="Nombre de jours"
              fullWidth
              margin="normal"
              type="number"
              name="nbjr"
              value={value.nbjr}
              onChange={handleChange}
            />
            <TextField
              label="Taux Journalier"
              fullWidth
              margin="normal"
              type="number"
              name="taux"
              value={value.taux}
              onChange={handleChange}
            />

            <Stack direction="row" spacing={2} justifyContent="space-between" sx={{ mt: 2 }}>
              <Button variant="contained" color="error" onClick={annul}>
                Annuler
              </Button>
              <Button variant="contained" color="primary" type="submit" disabled={!valide}>
                {onMe ? 'Modifier' : 'Ajouter'}
              </Button>
            </Stack>
          </Box>
        </Box>
      )}
    </>
  );
};

export default Formulaire;
