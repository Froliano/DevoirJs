import { saveNotes, loadNotes } from './storage.js';

// NoteForm réutilisé depuis app.js (ou à copier ici si besoin)
class NoteForm {
  constructor({ onSubmit }) {
    this.onSubmit = onSubmit;
    this.values = { title: '', description: '', id: null };
    this.form = document.getElementById('note-form-element');
    this.form.addEventListener('submit', (e) => {
      e.preventDefault();
      const title = this.form.title.value;
      const description = this.form.description.value;
      if (title.trim() === '' || title.length < 4) {
        this.showError('Le titre est obligatoirement supérieur à 4 caractères.');
        return;
      }
      this.hideError();
      this.onSubmit({ title, description, id: this.values.id });
      this.setValues({ title: '', description: '', id: null });
    });
  }
  setValues({ title, description, id }) {
    this.values = { title, description, id };
    this.form.title.value = title || '';
    this.form.description.value = description || '';
    if (id) {
      this.form.classList.add('editing');
      this.form.querySelector('button').textContent = 'Mettre à jour';
    } else {
        this.form.classList.remove('editing');
        this.form.querySelector('button').textContent = 'Créer une note';
    }
  }
  showError(msg) {
    const err = this.form.querySelector('.error-msg');
    err.textContent = msg;
    err.style.display = 'block';
  }
  hideError() {
    const err = this.form.querySelector('.error-msg');
    err.style.display = 'none';
  }
  add(container) {
    container.innerHTML = '';
    container.appendChild(this.form);
  }
}

let notes = loadNotes();
let editingId = null;

const formContainer = document.getElementById('note-form');
const listContainer = document.getElementById('notes-list');

const form = new NoteForm({
  onSubmit: ({ title, description, id }) => 
    {
    if (id) {
        notes = notes.map(n => n.id === id ? { id, title, description } : n);
        editingId = null;
    } else {
        notes.push({ id: Date.now(), title, description });
    }
    saveNotes(notes);
    notes.sort((a, b) => (a.title || '').localeCompare(b.title || '', 'fr', { sensitivity: 'base' }));
    renderNotes();
    form.setValues({ title: '', description: '', id: null });
  }
});
form.add(formContainer);

const notesList = new window.NotesList({
  onSelect: (note) => {
    editingId = note.id;
    form.setValues(note);
  },
  onDelete: (id) => {
    notes = notes.filter(n => n.id !== id);
    saveNotes(notes);
    if (editingId === id) {
      form.setValues({ title: '', description: '', id: null });
      editingId = null;
    }
    renderNotes();
  }
});
notesList.mount(listContainer);

function renderNotes() {
  notesList.renderAll(notes);
}

renderNotes();
