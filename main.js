const dashboard = document.getElementById("dashboardPage");
const form = document.getElementById("formPage");
const editForm = document.getElementById("editFormPage");

const fullName = document.querySelector("input[name=fullname-edit]");
const email = document.querySelector("input[name=email-edit]");
const phone = document.querySelector("input[name=phone-edit]");

const studentBody = document.getElementById("studentTableBody");

const addStudentBtn = document.getElementById("addStudentBtn");
const cancelBtn = document.getElementById("cancelBtn");

const studentForm = document.getElementById("studentForm");

const editStudentForm = document.getElementById("editStudentForm");

addStudentBtn.addEventListener("click", viewForm);

cancelBtn.addEventListener("click", viewDashboard);

// const example = [
//   {
//     name: "Alexander",
//     email: "lexizuchenna@gmail.com",
//     phone: "07043696226",
//     id: new Date().getTime(),
//   },
// ];

// const array = ["add", "remove", "keep"];

// console.log(array[1]);

// const stringifiedE = JSON.stringify(example);

// console.log(stringifiedE);
// console.log(example);

const localStudents = localStorage.getItem("students");

// console.log(JSON.parse("[]"));

const students = JSON.parse(localStudents || "[]");

// console.log(students.findIndex((x) => x.id === 1777809802662));

for (const student of students) {
  renderStudent(student);
}

studentForm.addEventListener("submit", (e) => {
  e.preventDefault();

  const formData = new FormData(e.target);

  const name = formData.get("fullname");
  const email = formData.get("email");
  const phone = formData.get("phone");

  if (!name || !email || !phone) return;

  const student = {
    id: new Date().getTime(),
    name,
    email,
    phone,
  };

  renderStudent(student);
  saveStudent(student);

  e.target.reset();
  viewDashboard();
});



editStudentForm.addEventListener("submit", (e) => {
  e.preventDefault();

  const updatedName = fullName.value;
  const updatedEmail = email.value;
  const updatedPhone = phone.value;

  const index = students.findIndex(
    (student) => student.id === currentEditId
  );

  if (index === -1) return;

  students[index].name = updatedName;
  students[index].email = updatedEmail;
  students[index].phone = updatedPhone;

  localStorage.setItem("students", JSON.stringify(students));

  studentBody.innerHTML = "";

  for (const student of students) {
    renderStudent(student);
  }

  viewDashboard();
});


function saveStudent(student) {
  students.push(student);
  localStorage.setItem("students", JSON.stringify(students));
}

function renderStudent(student) {
  const tr = document.createElement("tr");

  const htmlText = `
    <td style='display:none' id='${student.id}'>${student.id}</td>
    <td>${student.name}</td>
    <td>${student.email}</td>
    <td>${student.phone}</td>
    <td>
        <button onclick='editStudent(${student.id})' class='edit-btn'>Edit</button>
        <button onclick='deleteStudent(${student.id})'  class='delete-btn'>Delete</button>
    </td>
    `;

  tr.innerHTML = htmlText;

  studentBody.appendChild(tr);
}

function deleteStudent(id) {
  console.log(id);

  const index = students.findIndex((x) => x.id === id);

  if (index === -1) return;

  students.splice(index, 1);
  localStorage.setItem("students", JSON.stringify(students));

  const element = document.getElementById(id);

  element.parentElement.remove();
}

function editStudent(id) {
  console.log(id);

 const student = students.find((x) => x.id === id);

  if (!student) return;

  currentEditId = id;

  fullName.value = student.name;
  email.value = student.email;
  phone.value = student.phone;

  viewEditForm();
}

function viewForm() {
  dashboard.classList.remove("active");
  editForm.classList.remove("active");
  form.classList.add("active");
}

function viewEditForm() {
  dashboard.classList.remove("active");
  form.classList.remove("active");
  editForm.classList.add("active");
}

function viewDashboard() {
  dashboard.classList.add("active");
  form.classList.remove("active");
  editForm.classList.remove("active");

  studentForm.reset();
}

// const date = new Date();

// console.log(date.getTime());
