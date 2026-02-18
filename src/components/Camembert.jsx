import React, { useState, useEffect } from "react";
import axios from "axios";
import { PieChart } from '@mui/x-charts/PieChart';
import { Box, Typography } from "@mui/material";

const Camembert = () => {
  const [medecins, setMedecins] = useState([]);
  const [prestaStats, setPrestaStats] = useState({ total: 0, max: 0, min: 0 });

  useEffect(() => {
    fetchMedecins();
  }, []);

  useEffect(() => {
    const prestations = medecins.map((m) => Number(m.nb_jour) * Number(m.taux_journalier));
    const total = prestations.reduce((acc, val) => acc + val, 0);
    const max = prestations.length > 0 ? Math.max(...prestations) : 0;
    const min = prestations.length > 0 ? Math.min(...prestations) : 0;

    setPrestaStats({ total, max, min });
  }, [medecins]);

  const fetchMedecins = async () => {
    try {
      const response = await axios.get("http://localhost:5000/select");
      setMedecins(response.data);
    } catch (error) {
      console.error("Erreur lors du chargement des données :", error);
    }
  };

  return (
    <Box display="flex" justifyContent="center" alignItems="center" height="90vh">
      <Box textAlign="center">
        {/* Titre du graphique */}
        <Typography
          variant="h5"
          sx={{
            fontWeight: 'bold',
            marginBottom: 3,
            color: '#333',
            textTransform: 'uppercase',
            letterSpacing: '1px',
          }}
        >
          Répartition des Prestations des Médecins
        </Typography>

        {/* Camembert */}
        <PieChart
          sx={{ justifyContent: "center" }}
          series={[
            {
              data: [
                { id: 0, value: prestaStats.min, label: "Prestation Minimale" },
                { id: 1, value: prestaStats.max, label: "Prestation Maximale" },
                { id: 2, value: prestaStats.total, label: "Prestation Totale" },
              ],
              highlightScope: { faded: "global", highlighted: "item" },
              faded: { additionalRadius: -20, color: "gray" },
              valueFormatter: ({ value }) =>
                `${parseFloat(value).toLocaleString("fr-FR", {
                  minimumFractionDigits: 2,
                  maximumFractionDigits: 2,
                })} Ar`,
            },
          ]}
          width={600}
          height={300}
        />
      </Box>
    </Box>
  );
};

export default Camembert;
