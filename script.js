let editId = null;
let isJapanese = false;

const darkBtn = document.getElementById("darkBtn");
const langBtn = document.getElementById("langBtn");

const appTitle = document.getElementById("appTitle");
const addNoteTitle = document.getElementById("addNoteTitle");

const title = document.getElementById("title");
const subject = document.getElementById("subject");
const content = document.getElementById("content");
const important = document.getElementById("important");
const saveBtn = document.getElementById("saveBtn");
const search = document.getElementById("search");

const totalNotes = document.getElementById("totalNotes");
const subjectCount = document.getElementById("subjectCount");
const importantCount = document.getElementById("importantCount");
const progressBar = document.getElementById("progressBar");


// ======================
// DARK MODE
// ======================

darkBtn.addEventListener("click", function () {
    document.body.classList.toggle("dark");
});


// ======================
// LANGUAGE
// ======================

langBtn.addEventListener("click", function () {

    isJapanese = !isJapanese;

    if (isJapanese) {

        appTitle.textContent = "📘 コードノート";
        addNoteTitle.textContent = "📝 ノート追加";

        title.placeholder = "タイトル";
        content.placeholder = "内容を入力してください";

        saveBtn.textContent =
            editId == null ? "💾 保存" : "✏️ 更新";

        search.placeholder = "🔍 ノート検索";

    } else {

        appTitle.textContent = "📘 Code Note Advanced";
        addNoteTitle.textContent = "📝 Add New Note";

        title.placeholder = "Title";
        content.placeholder = "Write your note here...";

        saveBtn.textContent =
            editId == null ? "💾 Save Note" : "✏️ Update Note";

        search.placeholder = "🔍 Search Notes...";
    }
});


// ======================
// GET NOTES
// ======================

async function getNotes() {

    const userId = localStorage.getItem("user_id");

    if (!userId) {
        location.href = "login.html";
        return [];
    }

    const response = await fetch(
        "api/get_notes.php?user_id=" + userId
    );

    return await response.json();
}


// ======================
// SAVE / UPDATE
// ======================

async function saveNote() {

    const note = {

        title: title.value,
        subject: subject.value,
        content: content.value,
        important: important.checked

    };

    if (note.title.trim() == "") {

        alert(
            isJapanese
            ? "タイトルを入力してください"
            : "Enter Title"
        );

        return;
    }

    const formData = new FormData();

    formData.append(
        "user_id",
        localStorage.getItem("user_id")
    );

    formData.append("title", note.title);
    formData.append("category", note.subject);
    formData.append("code", note.content);
    formData.append(
        "pinned",
        note.important ? 1 : 0
    );


    if (editId != null) {

        formData.append("id", editId);

        await fetch("api/update_note.php", {
            method: "POST",
            body: formData
        });

        editId = null;

    } else {

        await fetch("api/save_note.php", {
            method: "POST",
            body: formData
        });
    }


    title.value = "";
    content.value = "";
    important.checked = false;
    subject.selectedIndex = 0;

    saveBtn.textContent =
        isJapanese ? "💾 保存" : "💾 Save Note";

    await loadNotes();
}


// ======================
// LOAD NOTES
// ======================

async function loadNotes() {

    let notes = await getNotes();

    const searchText =
        search.value.toLowerCase();

    notes = notes.filter(function (note) {

        return (
            String(note.title || "")
                .toLowerCase()
                .includes(searchText)
            ||
            String(note.category || "")
                .toLowerCase()
                .includes(searchText)
            ||
            String(note.code || "")
                .toLowerCase()
                .includes(searchText)
        );

    });


    const notesDiv =
        document.getElementById("notes");

    notesDiv.innerHTML = "";


    notes.forEach(function (note) {

        notesDiv.innerHTML += `

        <div
            class="note-card"
            onclick="openNote(${note.id})"
            style="cursor:pointer;"
        >

            <h3>
                ${note.pinned == 1 ? "📌 " : ""}
                ${escapeHTML(note.title)}
            </h3>

            <p>
                <b>
                    📚 ${escapeHTML(note.category)}
                </b>
            </p>

            <p>
                ${escapeHTML(note.code)}
            </p>

            <button
                class="edit-btn"
                onclick="event.stopPropagation(); editNote(${note.id})"
            >
                ✏️ Edit
            </button>

            <button
                class="delete-btn"
                onclick="event.stopPropagation(); deleteNote(${note.id})"
            >
                🗑 Delete
            </button>

        </div>

        `;
    });


    updateDashboard();
}


// ======================
// OPEN NOTE
// ======================

function openNote(id) {

    window.location.href =
        "note.html?id=" + id;
}


// ======================
// EDIT NOTE
// ======================

async function editNote(id) {

    const notes = await getNotes();

    const note =
        notes.find(function (n) {
            return n.id == id;
        });

    if (!note) {
        return;
    }

    title.value = note.title;
    subject.value = note.category;
    content.value = note.code;

    important.checked =
        note.pinned == 1;

    editId = id;

    saveBtn.textContent =
        isJapanese
        ? "✏️ 更新"
        : "✏️ Update Note";

    window.scrollTo({
        top: 0,
        behavior: "smooth"
    });
}


// ======================
// DELETE NOTE
// ======================

async function deleteNote(id) {

    if (!confirm("Delete this note?")) {
        return;
    }

    const formData = new FormData();

    formData.append("id", id);

    await fetch("api/delete_note.php", {
        method: "POST",
        body: formData
    });

    await loadNotes();
}


// ======================
// IMPORTANT NOTES
// ======================

function showImportantNotes() {

    const box =
        document.getElementById("importantSection");

    if (box.style.display === "none") {

        box.style.display = "block";

        loadImportantNotes();

    } else {

        box.style.display = "none";
    }
}


async function loadImportantNotes() {

    const notes = await getNotes();

    const div =
        document.getElementById("importantNotes");

    div.innerHTML = "";


    const importantNotes =
        notes.filter(function (note) {
            return note.pinned == 1;
        });


    if (importantNotes.length === 0) {

        div.innerHTML =
            "<p>No important notes yet.</p>";

        return;
    }


    importantNotes.forEach(function (note) {

        div.innerHTML += `

        <div
            class="note-card important-card"
            onclick="openNote(${note.id})"
            style="cursor:pointer;"
        >

            <h3>
                📌 ${escapeHTML(note.title)}
            </h3>

            <p>
                📚 ${escapeHTML(note.category)}
            </p>

            <p>
                ${escapeHTML(note.code)}
            </p>

        </div>

        `;
    });
}


// ======================
// ALL NOTES
// ======================

function showAllNotes() {

    const box =
        document.getElementById("allNotesSection");

    if (box.style.display === "none") {

        box.style.display = "block";

        loadAllNotes();

    } else {

        box.style.display = "none";
    }
}


async function loadAllNotes() {

    const notes = await getNotes();

    const div =
        document.getElementById("allNotesList");

    div.innerHTML = "";


    notes.forEach(function (note) {

        div.innerHTML += `

        <div
            class="note-card"
            onclick="openNote(${note.id})"
            style="cursor:pointer;"
        >

            <h3>
                ${note.pinned == 1 ? "📌 " : ""}
                ${escapeHTML(note.title)}
            </h3>

            <p>
                📚 ${escapeHTML(note.category)}
            </p>

            <p>
                ${escapeHTML(note.code)}
            </p>

        </div>

        `;
    });
}


// ======================
// SUBJECTS
// ======================

async function showSubjects() {

    const box =
        document.getElementById("subjectSection");

    if (box.style.display === "none") {

        box.style.display = "block";

        const notes = await getNotes();

        const div =
            document.getElementById("subjectList");

        div.innerHTML = "";


        const subjects = [
            ...new Set(
                notes.map(function (note) {
                    return note.category;
                })
            )
        ];


        subjects.forEach(function (item) {

            div.innerHTML += `

            <div class="note-card">

                <h3>
                    📚 ${escapeHTML(item)}
                </h3>

            </div>

            `;
        });

    } else {

        box.style.display = "none";
    }
}


// ======================
// DASHBOARD
// ======================

async function updateDashboard() {

    const notes = await getNotes();

    totalNotes.textContent =
        notes.length;


    const subjects = [
        ...new Set(
            notes.map(function (note) {
                return note.category;
            })
        )
    ];

    subjectCount.textContent =
        subjects.length;


    importantCount.textContent =
        notes.filter(function (note) {
            return note.pinned == 1;
        }).length;


    const progress =
        Math.min(notes.length * 10, 100);

    progressBar.style.width =
        progress + "%";
}


// ======================
// LOGOUT
// ======================

function logout() {

    localStorage.removeItem("user_id");

    location.href = "login.html";
}


// ======================
// SECURITY
// ======================

function escapeHTML(text) {

    const div =
        document.createElement("div");

    div.textContent =
        text || "";

    return div.innerHTML;
}


// ======================
// SEARCH
// ======================

search.addEventListener(
    "input",
    loadNotes
);


// ======================
// START
// ======================

loadNotes();