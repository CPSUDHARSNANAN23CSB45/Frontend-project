let addBtn = document.getElementById("addBtn");
let nameInput = document.getElementById("nameInput");
let courseInput = document.getElementById("courseInput");
let skillInput = document.getElementById("skillInput");

let previewName = document.getElementById("previewName");
let previewCourse = document.getElementById("previewCourse");
let previewSkills = document.getElementById("previewSkills");

let themeSelect = document.getElementById("themeSelect");
let generateBtn = document.getElementById("generateBtn");
let printBtn = document.getElementById("printBtn");

let errorPopup = document.getElementById("errorPopup");
let errorText = document.getElementById("errorText");
let resumePreview = document.getElementById("resumePreview");

let skills = [];

function showError(message) {
    errorText.innerText = message;
    errorPopup.style.display = "block";

    setTimeout(function () {
        errorPopup.style.display = "none";
    }, 2000);
}

addBtn.addEventListener("click", function () {
    let skill = skillInput.value.trim();

    if (skill === "") {
        showError("Please enter a skill!");
        return;
    }

    skills.push(skill);

    skillInput.value = "";
});

generateBtn.addEventListener("click", function () {
    let name = nameInput.value.trim();
    let course = courseInput.value.trim();
    let theme = themeSelect.value;

    if (name === "" || course === "" || skills.length === 0 || theme === "") {
        showError("All fields are mandatory!");
        return;
    }

    previewName.innerText = name;
    previewCourse.innerText = course;

    previewSkills.innerHTML = "";

    for (let i = 0; i < skills.length; i++) {
        let skillTag = document.createElement("span");
        skillTag.classList.add("badge", "bg-info", "text-dark", "m-1");
        skillTag.innerText = skills[i];
        previewSkills.appendChild(skillTag);
    }

    resumePreview.className = "resume-preview " + theme;
});

printBtn.addEventListener("click", function () {
    let name = nameInput.value.trim();
    let course = courseInput.value.trim();
    let theme = themeSelect.value;

    if (name === "" || course === "" || skills.length === 0 || theme === "") {
        showError("Fill all details before printing!");
        return;
    }

    window.print();
});