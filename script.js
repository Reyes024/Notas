const addContainer = document.getElementById('addContainer');
const colorMenu = document.getElementById('colorMenu');
const colorDots = document.querySelectorAll('.color-dot');
const notesContainer = document.getElementById('notesContainer');
const searchInput = document.getElementById('search');

// Mostrar menú al pasar el cursor
addContainer.addEventListener('mouseenter', () => {
  colorMenu.classList.add('active');
});
colorMenu.addEventListener('mouseenter', () => {
  colorMenu.classList.add('active');
});
addContainer.addEventListener('mouseleave', () => {
  setTimeout(() => {
    if (!colorMenu.matches(':hover') && !addContainer.matches(':hover')) {
      colorMenu.classList.remove('active');
    }
  }, 150);
});
colorMenu.addEventListener('mouseleave', () => {
  setTimeout(() => {
    if (!addContainer.matches(':hover') && !colorMenu.matches(':hover')) {
      colorMenu.classList.remove('active');
    }
  }, 150);
});

// Crear nota con color
colorDots.forEach(dot => {
  dot.addEventListener('click', () => {
    const color = dot.getAttribute('data-color');
    crearNota(color);
  });
});

function crearNota(color) {
  const note = document.createElement('div');
  note.className = 'note';
  note.style.background = color;

  const date = new Date().toLocaleDateString('es-MX', {
    day: '2-digit',
    month: 'long',
    year: 'numeric'
  });

  note.innerHTML = `
    <p class="note-text" contenteditable="false">Haz doble clic para editar esta nota...</p>
    <p class="date">${date}</p>
    <button class="delete-btn">🗑</button>
  `;

  notesContainer.prepend(note);

  const textElement = note.querySelector('.note-text');

  // Eliminar nota
  note.querySelector('.delete-btn').addEventListener('click', () => {
    note.style.transform = 'scale(0.8)';
    note.style.opacity = '0';
    setTimeout(() => note.remove(), 300);
  });

  // Habilitar edición al hacer doble clic
  textElement.addEventListener('dblclick', () => {
    // Si tiene el texto por defecto, lo borramos al editar por primera vez
    if (textElement.textContent.trim() === 'Haz doble clic para editar esta nota...') {
      textElement.textContent = '';
    }
    textElement.setAttribute('contenteditable', 'true');
    textElement.focus();
  });

  // Desactivar edición al perder foco
  textElement.addEventListener('blur', () => {
    textElement.setAttribute('contenteditable', 'false');
    // Si queda vacío después de editar, ponemos un marcador
    if (textElement.textContent.trim() === '') {
      textElement.textContent = 'Nota vacía...';
    }
  });
}

// Búsqueda
searchInput.addEventListener('input', e => {
  const query = e.target.value.toLowerCase();
  document.querySelectorAll('.note').forEach(note => {
    const texto = note.textContent.toLowerCase();
    note.style.display = texto.includes(query) ? 'block' : 'none';
  });
});
