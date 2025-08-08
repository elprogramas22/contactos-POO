class Contacto {
    constructor(nombre, telefono, email) {
        this.nombre = nombre;
        this.telefono = telefono;
        this.email = email;
    }
}

class Agenda {
    constructor() {
        this.contactos = [];
    }

    crear(contacto) {
        this.contactos.push(contacto);
    }

    buscar(nombre) {
        return this.contactos.find(c => c.nombre.toLowerCase() === nombre.toLowerCase());
    }

    eliminar(email) {
        this.contactos = this.contactos.filter(c => c.email !== email);
    }

    listar() {
        return this.contactos;
    }
}

const agenda = new Agenda();
const form = document.getElementById('contacto-form');
const listaContactos = document.getElementById('lista-contactos');

function mostrarContactos() {
    listaContactos.innerHTML = '';
    agenda.listar().forEach(contacto => {
        const li = document.createElement('li');
        li.innerHTML = `
            <div class="contact-info">
                <div><strong>Nombre:</strong> ${contacto.nombre}</div>
                <div><strong>Número:</strong> ${contacto.telefono}</div>
                <div><strong>Correo:</strong> ${contacto.email}</div>
            </div>
            <button class="delete-btn" data-email="${contacto.email}" title="Borrar">
                <i class="fa-solid fa-trash"></i>
            </button>
        `;
        listaContactos.appendChild(li);
    });
}

form.addEventListener('submit', function(e) {
    e.preventDefault();
    const nombre = document.getElementById('nombre').value.trim();
    const telefono = document.getElementById('telefono').value.trim();
    const email = document.getElementById('email').value.trim();

    const existe = agenda.listar().some(c => c.email === email);

    if (existe) {
        alert('ya digitaste ese contacto, coloca otro diferente porfa');
        return;
    }

    if (nombre && telefono && email) {
        const contacto = new Contacto(nombre, telefono, email);
        agenda.crear(contacto);
        mostrarContactos();
        form.reset();
    }
});

listaContactos.addEventListener('click', function(e) {
    const btn = e.target.closest('.delete-btn');
    if (btn) {
        const email = btn.getAttribute('data-email');
        agenda.eliminar(email);
        mostrarContactos();
    }
});

mostrarContactos();