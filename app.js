const express = require('express');
const mongoose = require('mongoose');
 
const app = express();
app.use(express.json());
 
// ==========================
// 🔹 Conexión a MongoDB
// ==========================
mongoose.connect("mongodb://localhost:27017/universidad", {
    useNewUrlParser: true,
    useUnifiedTopology: true,
})
.then(() => console.log('✅ Base de datos conectada'))
.catch((e) => console.log('❌ Error en la conexión: ' + e));
 
const { Schema } = mongoose;
 
// 📌 Esquema (tú manejas el _id manualmente)
const useAsignaturas = new Schema({
    _id: String,        // ID personalizado obligatorio
    materia: String,
    creditos: String
}, { versionKey: false });  // 🚫 Elimina el campo __v
 
 
// 📌 Modelo
const ModeloAsig = mongoose.model('Asignaturas', useAsignaturas);
 
// ==========================
// 🔹 Rutas para Postman
// ==========================
 // Ruta principal
app.get('/', (req, res) => {
    res.send('Servidor de la API de Asignaturas funcionando correctamente.');
});
// Listar todas las asignaturas
app.get('/asignaturas', async (req, res) => {
    try {
        const asignaturas = await ModeloAsig.find();
        res.json(asignaturas);
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});
 
// Crear nueva asignatura
app.post('/asignaturas', async (req, res) => {
    try {
        if (!req.body._id) {
            return res.status(400).json({ error: "Debes enviar un _id en el cuerpo del request" });
        }
 
        const nueva = new ModeloAsig(req.body);
        await nueva.save();
        res.status(201).json(nueva);
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});
 
// Buscar por ID
app.get('/asignaturas/:id', async (req, res) => {
    try {
        const asignatura = await ModeloAsig.findById(req.params.id);
        if (!asignatura) {
            return res.status(404).json({ error: "Asignatura no encontrada" });
        }
        res.json(asignatura);
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});
 
// Actualizar (PUT reemplaza todo el documento)
app.put('/asignaturas/:id', async (req, res) => {
    try {
        const actualizado = await ModeloAsig.findByIdAndUpdate(
            req.params.id,
            req.body,
            { new: true, runValidators: true }
        );
        if (!actualizado) {
            return res.status(404).json({ error: "Asignatura no encontrada" });
        }
        res.json(actualizado);
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});
 
// Actualizar parcialmente (PATCH)
app.patch('/asignaturas/:id', async (req, res) => {
    try {
        const actualizado = await ModeloAsig.findByIdAndUpdate(
            req.params.id,
            { $set: req.body },
            { new: true, runValidators: true }
        );
        if (!actualizado) {
            return res.status(404).json({ error: "Asignatura no encontrada" });
        }
        res.json(actualizado);
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});
 
// Eliminar
app.delete('/asignaturas/:id', async (req, res) => {
    try {
        const eliminado = await ModeloAsig.findByIdAndDelete(req.params.id);
        if (!eliminado) {
            return res.status(404).json({ error: "Asignatura no encontrada" });
        }
        res.json({ mensaje: '✅ Asignatura eliminada' });
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});
 
// 🚀 Iniciar servidor
app.listen(3000, () => console.log("Servidor corriendo en 👉 http://localhost:3000"));