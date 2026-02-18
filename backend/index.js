const express = require('express');  
const cors = require('cors');
const pool = require('./db');
const app = express();


//middleware
app.use(cors);//pour eviter les ports differents
app.use(express.json());//req.body   format donnees echangé etre BD et utilsateur 


//ROOT avec api REST pour communiquer entre base de donnees et utilisateur//
//root insert
app.post('/insert', async(req, res) =>{
    try{
        console.log('Route /insert appelée');
        console.log('req.body:', req.body); // ✅ ICI

        const {nom, nb_jour, taux_journalier} = req.body;
        if (!nom || !nb_jour || !taux_journalier) {
            return res.status(400).json({ error: "Les champs sont manquants" });
          }
      
        
        const newData = await pool.query("INSERT INTO medecin(nom, nb_jour, taux_journalier) VALUES($1, $2, $3) RETURNING *", [nom, nb_jour, taux_journalier]);
        console.log('Medecin inséré:', newData.rows);
        res.json({
            message: 'Medecin inséré: ',
            data: newData.rows
        });

        //console.log(req.body);
    } catch(error){
        console.error("Erreur de route /insert :", error.message);
        res.status(500).json({ error: 'Erreur lors de l\'insertion' });
    }
    
})

//route select
app.get('/select', async(req, res)=>{
    try {
        console.log('Route /select appelée');
        const fetchData = await pool.query("SELECT *FROM medecin");
        console.log('Medecins recuperés :', fetchData.rows);
        res.json(fetchData.rows);

    }catch(err){
        console.err("Erreur de route /select", err.message);
        res.status(500).json({error: 'erreur de recuperation'});
    }
})

app.delete('/delete/:id', async(req, res)=>{
    try {
        const {id}= req.params;
        const dataDelete = await pool.query("DELETE FROM medecin WHERE numed = $1", [id]);
        const num = id;
        if(dataDelete.rowCount > 0){
        console.log('Suppression avec succees', dataDelete.rows);
        res.json({
            message: "Suppression avec succées",
            data: num
        });} else {
            res.json({
                error: "Erreur de supression, données non trouvé",
                data: num
            });
        }
        
    } catch (error) {
        console.error('Erreur de route /delete/:id ', err.message);
        res.status(500).json({error: 'erreur de suppression de l\'id'})
    }
})
app.put('/update/:id', async(req, res)=>{
    try {
        const {id}= req.params;
        const { nom, nb_jour, taux_journalier } = req.body;
        const dataToUpdate = [nom, nb_jour, taux_journalier, id];

        const dataUpdate = await pool.query("UPDATE medecin SET nom=$1, nb_jour=$2, taux_journalier=$3 WHERE numed = $4", dataToUpdate);
        console.log('Modification avec succees ', dataUpdate.rows);
        if (dataUpdate.rowCount > 0) {
            const updatedUser = await pool.query("SELECT * FROM medecin WHERE numed = $1", [id]);
            res.json({
                message: "Modification réussie",
                data: updatedUser.rows[0]  // Renvoi des données mises à jour
            });
        } else {
            res.json({
                error: "Aucune modification effectuée"
            });
        }
        
     } catch (error) {
        console.error('Erreur de route /update/:id ', error.message);
     }
})


//demarrage de serveur en ecouttant le port 5000
app.listen(5000, ()=>{
    console.log('Serveur connecté sur le port 5000');
});