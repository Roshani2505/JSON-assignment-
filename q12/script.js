// Selecting elements
const addBtn = document.getElementById("addBtn");
const removeBtn = document.getElementById("removeBtn");
const container = document.getElementById("container");

// Add Paragraph
addBtn.addEventListener("click", function () {
    const para = document.createElement("p"); // create <p>
    para.textContent = "This is a new paragraph."; // add text
    container.appendChild(para); // add to container
});

// Remove Last Paragraph
removeBtn.addEventListener("click", function () {
    const lastPara = container.lastElementChild; // get last element only
    if (lastPara) {
        container.removeChild(lastPara); // remove it
    }
});
