document.addEventListener('DOMContentLoaded', async () => {
    const menuContainer = document.getElementById('dynamic-menu');
    const addForm = document.getElementById('add-menu-form');
    const viewPanel = document.getElementById('view-panel');
    const toggleBtn = document.getElementById('toggle-btn');
    const sidebar = document.getElementById('sidebar');
    const logoutBtn = document.getElementById('logout-btn');

    let menuData = [];

    function sanitizeInput(str) {
        const temp = document.createElement('div');
        temp.textContent = str;
        return temp.innerHTML;
    }

    async function cargarMenuDesdeDB() {
        const res = await fetch('/api/menu');
        if (res.status === 401) {
            location.href = '/login.html';
            return;
        }
        menuData = await res.json();
        renderMenu(menuData);
    }

    function renderInicio() {
        viewPanel.innerHTML = `
            <h2>Inicio y Resumen - Lab. Programación III</h2>
            <p style="margin: 10px 0 16px;">Selecciona una práctica desde el menú dinámico de la izquierda o visita el portal general con todas las prácticas:</p>
            <a href="https://cristopherhelenaperez-debug.github.io/Lab.-Lenguaje-Programacion-III-Practicas/" target="_blank" rel="noopener noreferrer" class="btn-primary" style="display: inline-block; text-decoration: none;">
                🌐 Abrir Portal General de Prácticas (GitHub Pages)
            </a>
        `;
    }

    function abrirEnlace(titulo, enlace) {
        if (enlace === '#inicio') {
            renderInicio();
            return;
        }
        if (enlace.startsWith('http')) {
            window.open(enlace, '_blank', 'noopener,noreferrer');
            viewPanel.innerHTML = `
                <h2>${sanitizeInput(titulo)}</h2>
                <p>Enlace abierto en una nueva pestaña: <a href="${sanitizeInput(enlace)}" target="_blank" rel="noopener noreferrer">${sanitizeInput(enlace)}</a></p>
            `;
        } else {
            viewPanel.innerHTML = `
                <h2>${sanitizeInput(titulo)}</h2>
                <p>Sección seleccionada: <code>${sanitizeInput(enlace)}</code></p>
            `;
        }
    }

    function renderMenu(data) {
        menuContainer.innerHTML = '';
        data.forEach(item => {
            const li = document.createElement('li');
            li.className = 'menu-item';
            const hasSubmenu = item.submenus && item.submenus.length > 0;

            const link = document.createElement('a');
            link.className = 'menu-link';
            link.href = item.enlace;
            link.innerHTML = `
                <span>${sanitizeInput(item.icono || '📌')} ${sanitizeInput(item.nombre)}</span>
                ${hasSubmenu ? '<span>▼</span>' : ''}
            `;

            link.addEventListener('click', (e) => {
                e.preventDefault();
                if (hasSubmenu) {
                    const submenuEl = li.querySelector('.submenu');
                    submenuEl.classList.toggle('open');
                } else {
                    abrirEnlace(item.nombre, item.enlace);
                }
            });

            li.appendChild(link);

            if (hasSubmenu) {
                const ulSub = document.createElement('ul');
                ulSub.className = 'submenu';
                item.submenus.forEach(sub => {
                    const subLi = document.createElement('li');
                    const subLink = document.createElement('a');
                    subLink.className = 'submenu-link';
                    subLink.href = sub.enlace;
                    subLink.textContent = sub.nombre;
                    subLink.addEventListener('click', (e) => {
                        e.preventDefault();
                        e.stopPropagation();
                        abrirEnlace(`${item.nombre} > ${sub.nombre}`, sub.enlace);
                    });
                    subLi.appendChild(subLink);
                    ulSub.appendChild(subLi);
                });
                li.appendChild(ulSub);
            }

            menuContainer.appendChild(li);
        });
    }

    addForm.addEventListener('submit', async (e) => {
        e.preventDefault();
        const id = document.getElementById('menu-id').value.trim();
        const nombre = document.getElementById('menu-nombre').value.trim();
        const icono = document.getElementById('menu-icono').value.trim() || '📌';
        const enlace = document.getElementById('menu-enlace').value.trim();

        const res = await fetch('/api/menu', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ id, nombre, icono, enlace })
        });
        const data = await res.json();
        if (!res.ok) {
            alert(data.error || 'No se pudo agregar');
            return;
        }
        addForm.reset();
        cargarMenuDesdeDB();
    });

    toggleBtn.addEventListener('click', () => {
        sidebar.classList.toggle('active');
    });

    logoutBtn.addEventListener('click', async () => {
        await fetch('/api/logout', { method: 'POST' });
        location.href = '/login.html';
    });
    
    async function cargarMenuDesdeDB() {
        try {
            const res = await fetch('/api/menu');
            if (res.status === 401) {
                location.href = '/login.html';
                return;
            }
            if (!res.ok) {
                throw new Error(`HTTP ${res.status}`);
            }
            menuData = await res.json();
            renderMenu(menuData);
        } catch (err) {
            menuContainer.innerHTML = `<li style="padding:1rem;color:#fca5a5;">No se pudo cargar el menú desde la BD (${sanitizeInput(err.message)}).</li>`;
        }
    }

    await cargarMenuDesdeDB();
    renderInicio();
});