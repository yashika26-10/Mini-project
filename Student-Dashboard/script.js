// Load existing students from localStorage
let students = JSON.parse(localStorage.getItem("students")) || [];
let editIndex = null; // tracks which student is being edited

// DOM elements
const popup = document.getElementById("popupForm");
const addBtn = document.getElementById("addStudentBtn");
const saveBtn = document.getElementById("saveStudentBtn");
const closeBtn = document.getElementById("closeFormBtn");
const searchInput = document.getElementById("searchInput");

addBtn.addEventListener("click", () => openForm());
closeBtn.addEventListener("click", closeForm);

function openForm(isEdit = false, index = null) {
    popup.classList.remove("hidden");

    if (isEdit) {
        document.getElementById("formTitle").innerText = "Edit Student";
        saveBtn.innerText = "Update";

        let s = students[index];
        document.getElementById("name").value = s.name;
        document.getElementById("roll").value = s.roll;
        document.getElementById("class").value = s.sclass;
        document.getElementById("age").value = s.age;
        editIndex = index;
    } else {
        document.getElementById("formTitle").innerText = "Add Student";
        saveBtn.innerText = "Save";

        document.getElementById("name").value = "";
        document.getElementById("roll").value = "";
        document.getElementById("class").value = "";
        document.getElementById("age").value = "";
        editIndex = null;
    }
}

function closeForm() {
    popup.classList.add("hidden");
}


saveBtn.addEventListener("click", () => {
    const name = document.getElementById("name").value;
    const roll = document.getElementById("roll").value;
    const sclass = document.getElementById("class").value;
    const age = document.getElementById("age").value;
    const photoInput = document.getElementById("photo").files[0];
  
    if (!name || !roll || !sclass || !age)
        return alert("Please fill all fields");

   
    let existingPhoto = editIndex !== null ? students[editIndex].photo : "";
    
       
    if (photoInput) {
        const reader = new FileReader();
        reader.onload = function () {

            const student = {
                name,
                roll,
                sclass,
                age,
                photo: reader.result // base64 image
            };

            saveStudent(student);
        };
        reader.readAsDataURL(photoInput);
    } else {
       
        const student = {
            name,
            roll,
            sclass,
            age,
            photo: existingPhoto
        };

        saveStudent(student);
    }
});


function saveStudent(student) {
    if (editIndex !== null) {
        students[editIndex] = student;
    } else {
        students.push(student);
    }

    localStorage.setItem("students", JSON.stringify(students));
    renderStudents();
    updateStats();
    closeForm();
}

function renderStudents() {
    const tbody = document.getElementById("studentBody");
    tbody.innerHTML = "";

    students
        .filter(s => {
            let keyword = searchInput.value.toLowerCase();
            return (
                s.name.toLowerCase().includes(keyword) ||
                s.roll.toString().includes(keyword)
            );
        })
        .forEach((s, index) => {
            tbody.innerHTML += `
                <tr>
                    <td>
                       <img src="${s.photo || 'default.png'}" width="40" height="40" style="border-radius:50%;object-fit:cover;">
                     </td>
                    <td>${s.name}</td>
                    <td>${s.roll}</td>
                    <td>${s.sclass}</td>
                    <td>${s.age}</td>
                    <td>
                        <button onclick="openForm(true, ${index})">Edit</button>
                        <button onclick="deleteStudent(${index})" style="background:#e74c3c">Delete</button>
                    </td>
                </tr>
            `;
        });
}

function deleteStudent(index) {
    if (confirm("Are you sure you want to delete this student?")) {
        students.splice(index, 1);
        localStorage.setItem("students", JSON.stringify(students));
        renderStudents();
        updateStats();
    }
}


function updateStats() {
    document.getElementById("totalStudents").innerText = students.length;

    let classes = new Set(students.map(s => s.sclass));
    document.getElementById("classCount").innerText = classes.size;

    let avg =
        students.reduce((sum, s) => sum + Number(s.age), 0) / students.length || 0;
    document.getElementById("avgAge").innerText = avg.toFixed(1);
}

searchInput.addEventListener("keyup", renderStudents);


renderStudents();
updateStats();
 function sortStudents() {
  const sortValue = document.getElementById("sortBy").value;

  if (sortValue === "name") {
    students.sort((a, b) => a.name.localeCompare(b.name));
  } 
  else if (sortValue === "roll") {
    students.sort((a, b) => a.roll.localeCompare(b.roll));
  }
  else if (sortValue === "class") {
    students.sort((a, b) => a.class.localeCompare(b.class));
  }

  localStorage.setItem("students", JSON.stringify(students));
  displayStudents();
}

function toggleDarkMode() {
  document.body.classList.toggle("dark");


  const mode = document.body.classList.contains("dark") ? "dark" : "light";
  localStorage.setItem("theme", mode);
}
 let currentPage = 1;
let rowsPerPage = 5;

function displayStudents() {
  const table = document.getElementById("studentTable");
  table.innerHTML = "";

  let start = (currentPage - 1) * rowsPerPage;
  let end = start + rowsPerPage;

  let paginatedStudents = students.slice(start, end);

  paginatedStudents.forEach(student => {
    table.innerHTML += `
      <tr>
        <td>${student.name}</td>
        <td>${student.roll}</td>
        <td>${student.class}</td>
        <td>${student.email}</td>
        <td>${student.gender}</td>
        <td>
          <button class="edit" onclick="editStudent(${student.id})">Edit</button>
          <button class="delete" onclick="deleteStudent(${student.id})">Delete</button>
        </td>
      </tr>
    `;
  });

  setupPagination();
}

function setupPagination() {
  const totalPages = Math.ceil(students.length / rowsPerPage);
  const pagination = document.getElementById("pagination");
  pagination.innerHTML = "";

  for (let i = 1; i <= totalPages; i++) {
    pagination.innerHTML += `<button onclick="changePage(${i})">${i}</button>`;
  }
}

function changePage(page) {
  currentPage = page;
  displayStudents();
}

// Load theme on startup
window.onload = function() {
  const savedTheme = localStorage.getItem("theme");
  if (savedTheme === "dark") {
    document.body.classList.add("dark");
  }
  displayStudents();
};
