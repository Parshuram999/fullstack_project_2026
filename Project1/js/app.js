// Show Notes
showNotes();

let addBtn = document.getElementById("addBtn");
addBtn.addEventListener("click", function () {
    let noteText = document.getElementById("noteText");

    let notes = localStorage.getItem("notes");
    let notesObj = notes ? JSON.parse(notes) : [];

    if (noteText.value.trim() === "") {
        alert("Note cannot be empty");
        return;
    }

    notesObj.push(noteText.value);
    localStorage.setItem("notes", JSON.stringify(notesObj));
    noteText.value = "";
    showNotes();
});

// Display Notes
function showNotes() {
    let notes = localStorage.getItem("notes");
    let notesObj = notes ? JSON.parse(notes) : [];

    let html = "";
    notesObj.forEach(function (element, index) {
        html += `
        <div class="col-md-4 noteCard">
            <div class="card shadow-sm">
                <div class="card-body">
                    <h5 class="card-title">Note ${index + 1}</h5>
                    <p class="card-text">${element}</p>

                    <button class="btn btn-sm btn-warning me-2" onclick="editNote(${index})">
                        Edit
                    </button>

                    <button class="btn btn-sm btn-danger" onclick="deleteNote(${index})">
                        Delete
                    </button>
                </div>
            </div>
        </div>`;
    });

    let notesElm = document.getElementById("notes");
    notesElm.innerHTML = notesObj.length !== 0 ? html : `<p>No notes yet 😐</p>`;
}

// Delete Note
function deleteNote(index) {
    let notes = JSON.parse(localStorage.getItem("notes"));
    notes.splice(index, 1);
    localStorage.setItem("notes", JSON.stringify(notes));
    showNotes();
}

// Edit Note
function editNote(index) {
    let notes = JSON.parse(localStorage.getItem("notes"));
    let newText = prompt("Edit your note:", notes[index]);

    if (newText !== null && newText.trim() !== "") {
        notes[index] = newText;
        localStorage.setItem("notes", JSON.stringify(notes));
        showNotes();
    }
}

// Search / Filter Notes
let search = document.getElementById("searchTxt");
search.addEventListener("input", function () {
    let inputVal = search.value.toLowerCase();
    let noteCards = document.getElementsByClassName("noteCard");

    Array.from(noteCards).forEach(function (element) {
        let cardText = element.getElementsByTagName("p")[0].innerText.toLowerCase();
        element.style.display = cardText.includes(inputVal) ? "block" : "none";
    });
});