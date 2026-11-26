const sqlite3 = require('sqlite3').verbose();
const path = require('path');

const db = new sqlite3.Database(path.join(__dirname, 'practicas.sqlite'), (err) => {
    if (err) {
        console.error('Error al abrir SQLite:', err.message);
    } else {
        console.log('SQLite conectado.');
    }
});

const defaultMenuData = [
    {
        id: "m0",
        nombre: "Inicio y Resumen",
        icono: "🏠",
        enlace: "#inicio",
        submenus: []
    },
    {
        id: "m1",
        nombre: "Práctica 1: Web Personal",
        icono: "🌐",
        enlace: "https://cristopherhelenaperez-debug.github.io/Lab.-Lenguaje-Programacion-III-Practicas/Practica%201/index.html",
        submenus: []
    },
    {
        id: "m2",
        nombre: "Práctica 2: Biografía y 102 HTML",
        icono: "📄",
        enlace: "Practica 2/index.html",
        submenus: [
            { id: "sm201", nombre: "Biografía y Horario", enlace: "https://cristopherhelenaperez-debug.github.io/Lab.-Lenguaje-Programacion-III-Practicas/Practica%202/index.html" },
            { id: "sm202", nombre: "102 Etiquetas HTML", enlace: "https://cristopherhelenaperez-debug.github.io/Lab.-Lenguaje-Programacion-III-Practicas/Practica%202/Listado.html" }
        ]
    },
    {
        id: "m3",
        nombre: "Práctica 3: Banco Anthem",
        icono: "🏦",
        enlace: "https://cristopherhelenaperez-debug.github.io/Lab.-Lenguaje-Programacion-III-Practicas/Practica%203/index.html",
        submenus: []
    },
    {
        id: "m4",
        nombre: "Práctica 4: Menú Dinámico",
        icono: "🧭",
        enlace: "https://cristopherhelenaperez-debug.github.io/Lab.-Lenguaje-Programacion-III-Practicas/Practica%204/index.html",
        submenus: []
    },
    {
        id: "m5",
        nombre: "Práctica 5: Pruebas (UI, BDD, Perf.)",
        icono: "🧪",
        enlace: "Practica 5/Práctica 5.2. Pruebas BDD con Gherkin/index.html",
        submenus: [
            { id: "sm501", nombre: "5.1 Playwright / Cypress (README)", enlace: "https://cristopherhelenaperez-debug.github.io/Lab.-Lenguaje-Programacion-III-Practicas/Practica%205/Pr%C3%A1ctica%205.1.%20Pruebas%20Automatizadas%20de%20UI%20y%20API%20con%20Playwright/README.md" },
            { id: "sm502", nombre: "5.2 Pruebas BDD con Gherkin", enlace: "https://github.com/cristopherhelenaperez-debug/Lab.-Lenguaje-Programacion-III-Practicas/blob/main/Practica%205/Pr%C3%A1ctica%205.2.%20Pruebas%20BDD%20con%20Gherkin/README.md" },
            { id: "sm503", nombre: "5.3 Performance k6 (README)", enlace: "https://cristopherhelenaperez-debug.github.io/Lab.-Lenguaje-Programacion-III-Practicas/Practica%205/Pr%C3%A1ctica%205.3.%20Pruebas%20de%20Performance%20con%20k6/README.md" }
        ]
    },
    {
        id: "m6",
        nombre: "Práctica 6: XML, JSON y AJAX",
        icono: "📦",
        enlace: "Practica 6/XML/Resumen XML.pdf",
        submenus: [
            { id: "sm601", nombre: "Resumen XML (PDF)", enlace: "https://cristopherhelenaperez-debug.github.io/Lab.-Lenguaje-Programacion-III-Practicas/Practica%206/XML/Resumen%20XML.pdf" },
            { id: "sm602", nombre: "Resumen JSON (PDF)", enlace: "https://cristopherhelenaperez-debug.github.io/Lab.-Lenguaje-Programacion-III-Practicas/Practica%206/JSON/Resumen%20JSON.pdf" },
            { id: "sm603", nombre: "Resumen AJAX (PDF)", enlace: "https://cristopherhelenaperez-debug.github.io/Lab.-Lenguaje-Programacion-III-Practicas/Practica%206/AJAX/Resumen%20AJAX.pdf" }
        ]
    },
    {
        id: "m7",
        nombre: "Práctica 7: Form. Multipágina y BD",
        icono: "🗄️",
        enlace: "https://cristopherhelenaperez-debug.github.io/Lab.-Lenguaje-Programacion-III-Practicas/Practica%207/index.html",
        submenus: []
    },
    {
        id: "m8",
        nombre: "Práctica 8: Patrón MVC",
        icono: "🏗️",
        enlace: "https://cristopherhelenaperez-debug.github.io/Lab.-Lenguaje-Programacion-III-Practicas/Practica%208/MVC%20origen%20evoluci%C3%B3n%20y%20uso%20actual%20en%20aplicaciones%20web.pdf",
        submenus: []
    },
    {
        id: "m9",
        nombre: "Práctica 9: Validar Cédula RD",
        icono: "🪪",
        enlace: "https://cristopherhelenaperez-debug.github.io/Lab.-Lenguaje-Programacion-III-Practicas/Practica%209/index.html",
        submenus: []
    },
    {
        id: "m10",
        nombre: "Práctica 10: Spring Framework",
        icono: "🍃",
        enlace: "https://cristopherhelenaperez-debug.github.io/Lab.-Lenguaje-Programacion-III-Practicas/Practica%2010/Spring%20Framework.pdf",
        submenus: []
    },
    {
        id: "m11",
        nombre: "Proyecto Final: ChatBot UASD",
        icono: "🤖",
        enlace: "https://cristopherhelenaperez-debug.github.io/Lab.-Lenguaje-Programacion-III-Practicas/ChatBotUASD/public/index.html",
        submenus: []
    }
];

db.serialize(() => {
    db.run(`
        CREATE TABLE IF NOT EXISTS usuario_login (
            id INTEGER PRIMARY KEY AUTOINCREMENT,
            usuario TEXT UNIQUE NOT NULL,
            password TEXT NOT NULL
        )
    `);

    db.run(
        `INSERT OR IGNORE INTO usuario_login (usuario, password) VALUES (?, ?)`,
        ['cristo10065', 'CristoRey!']
    );

    db.run(`
        CREATE TABLE IF NOT EXISTS menu_practicas (
            id TEXT PRIMARY KEY,
            nombre TEXT NOT NULL,
            icono TEXT NOT NULL,
            enlace TEXT NOT NULL,
            submenus_json TEXT NOT NULL,
            orden INTEGER NOT NULL
        )
    `);

    const stmt = db.prepare(`
        INSERT OR IGNORE INTO menu_practicas (id, nombre, icono, enlace, submenus_json, orden)
        VALUES (?, ?, ?, ?, ?, ?)
    `);

    defaultMenuData.forEach((item, index) => {
        stmt.run(
            item.id,
            item.nombre,
            item.icono,
            item.enlace,
            JSON.stringify(item.submenus || []),
            index
        );
    });

    stmt.finalize((err) => {
        if (err) console.error('Error al insertar menú:', err.message);
        db.get('SELECT COUNT(*) AS total FROM menu_practicas', (e, row) => {
            if (!e && row) console.log(`Opciones en menu_practicas: ${row.total}`);
        });
    });
});

module.exports = db;