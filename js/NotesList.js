class NotesList {
  constructor({ onSelect, onDelete }) {
    this.container = null;
    this.notes = [];
    this.onSelect = onSelect;
    this.onDelete = onDelete;
  }

  mount(container) {
    this.container = container;
    this.renderAll(this.notes);
  }

  add(note) {
    this.notes.push(note);
    this.renderAll(this.notes);
  }

  update(note) {
    this.notes = this.notes.map(n => n.id === note.id ? note : n);
    this.renderAll(this.notes);
  }

  remove(id) {
    this.notes = this.notes.filter(n => n.id !== id);
    this.renderAll(this.notes);
  }

  renderAll(notes) {
    this.notes = notes.slice();
    if (!this.container) return;
    this.container.innerHTML = '';
    this.notes.forEach(note => {
      const card = document.createElement('div');
      card.className = 'note-card';
      card.innerHTML = `
        <strong>${note.title}</strong>
        <p>${note.description}</p>
        <button class="delete-btn" title="Supprimer">×</button>
      `;
      card.addEventListener('click', () => this.onSelect(note));
      card.querySelector('.delete-btn').addEventListener('click', (e) => {
        e.stopPropagation();
        this.onDelete(note.id);
      });
      this.container.appendChild(card);
    });
  }
}

window.NotesList = NotesList;
