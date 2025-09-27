

const express = require('express');
const app = express();

app.use(express.json());


app.listen(3000, () => {
    console.log('🏆 API Torneo Gaming en http://localhost:3000');
});


//Datos simulados
// Array de jugadores (Objetos) del torneo (será nuestra base de datos temporal)
let jugadores = [
    { id: 1, nickname: "DragonSlayer", juego: "League of Legends", nivel: "Pro", pais: "Colombia" },
    { id: 2, nickname: "ShadowNinja", juego: "CS:GO", nivel: "Semi-Pro", pais: "México" },
    { id: 3, nickname: "FireMage", juego: "Valorant", nivel: "Amateur", pais: "Argentina" }
];

//1.-Endpoint raíz
app.get('/', (req, res) => {
    res.json({
        titulo: "Bienvenidos a la clase de hoy",
        mensaje: "Hoy vamos a aprender a crear una ruta en Node.js con Express, así que espero que pongan mucha atención para compartirles este plus.",
        recordatorio: "Conéctense y sigan el paso a paso en sus dispositivos",
        profesor: "Kevin",
        fecha: new Date().toLocaleDateString()
    });
});


//2.-Endpoint path
app.get('/path', (req, res) => {
    res.json({ hola: 'path' });
});

//3.-Endpoint path/path2
app.get('/path/path2', (req, res) => {
    res.json({ hola: 'path2' });
});

//4.-Endpoint pathvariable/:valor    ejemplo: pathvariable/1234   o   pathvariable/abcd
app.get('/pathvariable/:valor', (req, res) => {
    let valor = req.params.valor;
    res.json({ pathvariable: valor });
});

//5.-Endpoint pathvariable/:valor/ruta  ejemplo: pathvariable/1234/ruta   o   pathvariable/abcd/ruta
app.get('/pathvariable/:valor/ruta', (req, res) => {
    let valor = req.params.valor;
    res.json({ pathvariable: valor });
});

//6.-Endpoint query   ejemplo: query?nombre=Juan&apellido=Perez
app.get('/query', (req, res) => {
    let nombre = req.query.nombre || 'No enviado';
    let apellido = req.query.apellido || 'No enviado';
    res.json({ nombre: nombre, apellido: apellido });
});

//7.-Endpoint post   (body)   ejemplo: { "nombre": "Juan", "apellido": "Perez" }
app.post('/save', (req, res) => {
    let nombre = req.body.nombre || 'No enviado';
    let apellido = req.body.apellido || 'No enviado';
    res.json({ nombre: nombre, apellido: apellido });
});


//8.-Endpoint put   (body y path variable)   ejemplo: pathvariable/1234   body: { "nombre": "Juan", "apellido": "Perez" }
app.put('/update/:id', (req, res) => {
    let id = req.params.id;
    let nombre = req.body.nombre || 'No enviado';
    let apellido = req.body.apellido || 'No enviado';
    res.json({ id: id, nombre: nombre, apellido: apellido });
});

//9.-Endpoint delete   (path variable)   ejemplo: pathvariable/1234
app.delete('/delete/:id', (req, res) => {
    let id = req.params.id;
    res.json({ id: id });
});

