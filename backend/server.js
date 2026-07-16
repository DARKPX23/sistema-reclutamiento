const express = require('express');
const cors = require('cors');
const app = express();

app.use(cors()); // Esto permite que Vue lea la información de Node sin bloqueos
app.use(express.json());

// Ruta de prueba (Simula lo que tus compañeros traerán de la base de datos)
app.get('/api/vacantes', (req, res) => {
    const vacantesFicticias = [
        { id: 1, titulo: 'Desarrollador Junior Node.js', departamento: 'Tecnología', ubicacion: 'Remoto' },
        { id: 2, titulo: 'Diseñador UI/UX', departamento: 'Diseño', ubicacion: 'Híbrido' }
    ];
    res.json(vacantesFicticias);
});

const PORT = 3000;
app.listen(PORT, () => {
    console.log(`Servidor Node listo en http://localhost:${PORT}`);
});