# 📚 Portal Integrador de Prácticas - Laboratorio de Lenguaje de Programación III

Aplicación web desarrollada en **Node.js**, **Express** y **SQLite** como trabajo individual para **Laboratorio de Lenguaje de Programación III**. Integra un acceso con credenciales, almacenamiento de opciones del menú en base de datos SQLite y un menú dinámico con acceso a todas las prácticas realizadas y al portal general del curso.

---

## 🔐 Credenciales de Acceso

Para ingresar desde la pantalla de inicio de sesión (`login.html`):

* **Usuario:** `cristo10065`
* **Contraseña:** `CristoRey!`

---

## 🗄️ Base de Datos (SQLite)

El proyecto utiliza **SQLite** (`practicas.sqlite`, generado automáticamente al iniciar el servidor) con dos tablas principales:
* `usuario_login`: Almacena el usuario autorizado (`cristo10065`).
* `menu_practicas`: Almacena las opciones del menú dinámico, submenús y enlaces de las prácticas (Práctica 1 a Práctica 10, Proyecto Final ChatBot UASD y secciones de apoyo). Permite además agregar nuevas opciones desde la interfaz.

---

## 🌐 Enlaces del Proyecto y Portal General

* **Portal General de Prácticas (GitHub Pages):** [https://cristopherhelenaperez-debug.github.io/Lab.-Lenguaje-Programacion-III-Practicas/](https://cristopherhelenaperez-debug.github.io/Lab.-Lenguaje-Programacion-III-Practicas/)

---

## ⚙️ Instalación y Ejecución Local

1. Clona o descarga este repositorio desde GitHub.
2. Abre una terminal en la carpeta del proyecto e instala las dependencias:
   ```bash
    npm install
#   Inicia el servidor:
    Abre la terminal en la carpeta donde este el server.js
    node server.js

#   Abre tu navegador en http://localhost:3000, inicia sesión con las credenciales indicadas y navega por el menú dinámico.

📝 Nota sobre Despliegue Web y GitHub
GitHub aloja el código fuente, la configuración y el esquema/base de datos del proyecto.

Como este proyecto incluye un backend en Node.js + Express y sesiones (/api/login, /api/menu), GitHub Pages por sí solo solo sirve archivos estáticos (no ejecuta server.js). Para que el login y la lectura desde SQLite funcionen en una URL pública en vivo, el repositorio debe desplegarse en un servicio que soporte aplicaciones Node.js (como Render, Railway u otro hosting con Node).

Autor: Cristopher Helena Pérez (100658882) — UASD