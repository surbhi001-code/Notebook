document.addEventListener('DOMContentLoaded', () => {
    const notesList = document.getElementById('notes-list');
    const noteTitleInput = document.getElementById('note-title');
    const noteDescInput = document.getElementById('note-desc');
    const addNoteBtn = document.getElementById('add-note-btn');
    const totalNotesSpan = document.getElementById('total-notes');
    const showingNotesSpan = document.getElementById('showing-notes');
    const searchInput = document.getElementById('search-notes');

    let notes = [];

    const updateStats = () => {
        totalNotesSpan.textContent = notes.length;
        const visibleNotes = notesList.querySelectorAll('.note');
        showingNotesSpan.textContent = visibleNotes.length;
    };

    const renderNotes = (filteredNotes = notes) => {
        notesList.innerHTML = '';
        filteredNotes.forEach(note => {
            const noteDiv = document.createElement('div');
            noteDiv.className = 'note';
            noteDiv.innerHTML = `
                <div>
                    <h3>${note.title}</h3>
                    <p>${note.desc}</p>
                </div>
                <button class="delete-btn">DELETE</button>
            `;
            noteDiv.querySelector('.delete-btn').addEventListener('click', () => {
                notes = notes.filter(n => n.id !== note.id);
                renderNotes();
            });
            notesList.appendChild(noteDiv);
        });
        updateStats();
    };

    addNoteBtn.addEventListener('click', () => {
        const title = noteTitleInput.value.trim();
        const desc = noteDescInput.value.trim();

        if (title || desc) {
            const newNote = {
                id: Date.now(), // Unique ID for each note
                title: title || 'Untitled Note',
                desc: desc || 'No description'
            };
            notes.push(newNote);
            noteTitleInput.value = '';
            noteDescInput.value = '';
            renderNotes();
        }
    });

    searchInput.addEventListener('input', (e) => {
        const query = e.target.value.toLowerCase();
        const filteredNotes = notes.filter(note =>
            note.title.toLowerCase().includes(query) ||
            note.desc.toLowerCase().includes(query)
        );
        renderNotes(filteredNotes);
    });

    // Initial render
    renderNotes();
});
