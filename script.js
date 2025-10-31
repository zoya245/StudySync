const input = document.getElementById('noteInput');
const btn = document.getElementById('addNote');
const container = document.getElementById('notesContainer');

btn.addEventListener('click', () => {
  const noteText = input.value.trim();
  if (noteText === '') return;

  const note = document.createElement('div');
  note.classList.add('note');
  note.textContent = noteText;
  container.appendChild(note);

  input.value = '';
});