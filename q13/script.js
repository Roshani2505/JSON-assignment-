// Selecting elements
const notesArea = document.getElementById("notes");
const saveBtn = document.getElementById("saveBtn");
const loadBtn = document.getElementById("loadBtn");
const clearBtn = document.getElementById("clearBtn");

// ----------------------------
// Load notes when page loads
// ----------------------------
window.addEventListener("DOMContentLoaded", function () {
    const savedNotes = localStorage.getItem("userNotes");

    if (savedNotes) {
        notesArea.value = savedNotes; // Display saved notes
    }
});

// ----------------------------
// Save Notes Button
// ----------------------------
saveBtn.addEventListener("click", function () {
    const text = notesArea.value.trim(); // remove extra spaces

    if (text === "") {
        alert("Cannot save empty notes!");
        return;
    }

    localStorage.setItem("userNotes", text); // save to localStorage
    alert("Notes saved successfully!");
});

// ----------------------------
// Load Notes Button
// ----------------------------
loadBtn.addEventListener("click", function () {
    const savedNotes = localStorage.getItem("userNotes");

    if (savedNotes) {
        notesArea.value = savedNotes;
    } else {
        alert("No saved notes found!");
    }
});

// ----------------------------
// Clear Notes Button
// ----------------------------
clearBtn.addEventListener("click", function () {
    localStorage.removeItem("userNotes"); // delete from localStorage
    notesArea.value = ""; // clear textarea
    alert("Notes cleared!");
});
