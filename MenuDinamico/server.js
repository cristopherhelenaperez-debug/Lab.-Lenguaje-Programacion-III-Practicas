const express = require('express');
const session = require('express-session');
const path = require('path');
const db = require('./database');

const app = express();
const PORT = process.env.PORT || 3000;

app.use(express.json());
app.use(session({
    secret: 'practicas-lab3-2026',
    resave: false,
    saveUninitialized: false
}));

function requiereLogin(req, res, next) {
    if (req.session && req.session.autenticado) return next();
    if (req.path.startsWith('/api/')) return res.status(401).json({ error: 'No autenticado' });
    return res.redirect('/login.html');
}

app.get('/login.html', (req, res) => {
    if (req.session && req.session.autenticado) return res.redirect('/index.html');
    res.sendFile(path.join(__dirname, 'public', 'login.html'));
});

app.use('/css', express.static(path.join(__dirname, 'public', 'css')));
app.use('/js', express.static(path.join(__dirname, 'public', 'js')));

app.post('/api/login', (req, res) => {
    const { usuario, password } = req.body;
    db.get(
        'SELECT usuario FROM usuario_login WHERE usuario = ? AND password = ?',
        [usuario, password],
        (err, row) => {
            if (err) return res.status(500).json({ error: 'Error de BD' });
            if (!row) return res.status(401).json({ error: 'Credenciales incorrectas' });
            req.session.autenticado = true;
            req.session.usuario = row.usuario;
            res.json({ ok: true });
        }
    );
});

app.post('/api/logout', (req, res) => {
    req.session.destroy(() => res.json({ ok: true }));
});

// Leer todas las páginas/prácticas guardadas en la DB
app.get('/api/menu', requiereLogin, (req, res) => {
    db.all('SELECT * FROM menu_practicas ORDER BY orden ASC', [], (err, rows) => {
        if (err) return res.status(500).json({ error: 'Error al leer el menú' });
        const menu = rows.map(r => ({
            id: r.id,
            nombre: r.nombre,
            icono: r.icono,
            enlace: r.enlace,
            submenus: JSON.parse(r.submenus_json || '[]')
        }));
        res.json(menu);
    });
});

// Guardar nueva opción en la DB
app.post('/api/menu', requiereLogin, (req, res) => {
    const { id, nombre, icono, enlace } = req.body;
    if (!id || !nombre || !enlace) {
        return res.status(400).json({ error: 'Faltan datos' });
    }
    db.get('SELECT COUNT(*) AS total FROM menu_practicas', [], (err, countRow) => {
        const orden = countRow ? countRow.total : 99;
        db.run(
            'INSERT INTO menu_practicas (id, nombre, icono, enlace, submenus_json, orden) VALUES (?, ?, ?, ?, ?, ?)',
            [id, nombre, icono || '📌', enlace, '[]', orden],
            function (insertErr) {
                if (insertErr) {
                    return res.status(400).json({ error: 'El ID ya existe o hubo un error' });
                }
                res.status(201).json({ ok: true });
            }
        );
    });
});

app.get('/', (req, res) => {
    res.redirect(req.session && req.session.autenticado ? '/index.html' : '/login.html');
});

app.use(requiereLogin, express.static(path.join(__dirname, 'public')));

app.listen(PORT, () => {
    console.log(`Servidor en http://localhost:${PORT}`);
});