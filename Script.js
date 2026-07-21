let students = JSON.parse(localStorage.getItem("students")) || [];
let editIndex = -1;
const studentId = document.getElementById("studentId");
const studentName = document.getElementById("studentName");
const studentAge = document.getElementById("studentAge");
const studentCourse = document.getElementById("studentCourse");
const studentEmail = document.getElementById("studentEmail");
const studentPhone = document.getElementById("studentPhone");
const addBtn = document.getElementById("addBtn");
const studentTable = document.getElementById("studentTable");
const studentCount = document.getElementById("studentCount");
const searchStudent = document.getElementById("searchStudent");
const filterCourse = document.getElementById("filterCourse");
const sortName = document.getElementById("sortName");
const sortAge = document.getElementById("sortAge");

function saveStudents() {
    localStorage.setItem("students", JSON.stringify(students));
}

function validateForm (){
    if(studentId.value.trim() === "") {
        alert("Students ID is required");
        return false;
    }
    if (studentName.value.trim() === ""){
        alert("Students Name is required");
        return false;
    }
    if(studentAge.value.trim() === ""){
        alert("Students Age is required");
        return false;
    }
    if (studentCourse.value === ""){
        alert("Select a course");
        return false;
    }
    if(studentEmail.value.trim() === ""){
        alert("Email is required");
        return false;
    }
    if (!studentEmail.value.includes("@")) {
    alert("Enter a valid email");
    return false;
}
    if(studentPhone.value.length !== 10){
        alert ("Phone number must contain 10 digits");
        return false;
    }
    return true;
}

addBtn.addEventListener("click", function(){
    if (!validateForm()){
        return;
    }
    const student = {
        id: studentId.value,
        name: studentName.value,
        age: studentAge.value,
        course: studentCourse.value,
        email: studentEmail.value,
        phone: studentPhone.value
    };

    if (editIndex === -1) {
        students.push(student);
    }
    else {
        students[editIndex] = student;
        editIndex = -1;
        addBtn.innerText = "Add Student";
    }
    saveStudents();
    displayStudents();
    clearForm();
});


function displayStudents(studentList = students) {

    studentTable.innerHTML = "";

    studentList.forEach((student, index) => {

        let row = `
        <tr>

            <td>${student.id}</td>

            <td>${student.name}</td>

            <td>${student.age}</td>

            <td>${student.course}</td>

            <td>${student.email}</td>

            <td>${student.phone}</td>

            <td>

                <button class="editBtn"
                        onclick="editStudent(${index})">
                    Edit
                </button>

                <button class="deleteBtn"
                        onclick="deleteStudent(${index})">
                    Delete
                </button>

            </td>

        </tr>
        `;

        studentTable.innerHTML += row;

    });

    updateStudentCount();

}


function clearForm() {

    studentId.value = "";

    studentName.value = "";

    studentAge.value = "";

    studentCourse.value = "";

    studentEmail.value = "";

    studentPhone.value="";

}


function updateStudentCount() {

    studentCount.innerHTML =
        `Total Students : ${students.length}`;

}

displayStudents();

function editStudent(index) {

    let student = students[index];

    studentId.value = student.id;
    studentName.value = student.name;
    studentAge.value = student.age;
    studentCourse.value = student.course;
    studentEmail.value = student.email;
    studentPhone.value = student.phone;

    editIndex = index;
    addBtn.innerText = "Update Student";

}

function deleteStudent(index) {

    let confirmDelete = confirm(
        "Are you sure you want to delete this student?"
    );

    if (confirmDelete) {

        // Remove student from array
        students.splice(index, 1);

        // Save updated data
        saveStudents();

        // Refresh table
        displayStudents();

    }

}

searchStudent.addEventListener("keyup", function () {

    let keyword = searchStudent.value.toLowerCase();

    let filteredStudents = students.filter(function(student){

        return (
            student.id.toLowerCase().includes(keyword) ||
            student.name.toLowerCase().includes(keyword)
        );

    });

    displayStudents(filteredStudents);

});

filterCourse.addEventListener("change", function () {

    let selectedCourse = filterCourse.value;

    if(selectedCourse === "All"){

        displayStudents();

        return;

    }

    let filteredStudents = students.filter(function(student){

        return student.course === selectedCourse;

    });

    displayStudents(filteredStudents);

});

sortName.addEventListener("click", function () {

    students.sort(function (a, b) {

        return a.name.localeCompare(b.name);

    });

    saveStudents();

    displayStudents();

});

sortAge.addEventListener("click", function () {

    students.sort(function (a, b) {

        return a.age - b.age;

    });

    saveStudents();

    displayStudents();

});

window.onload = function () {

    displayStudents();

};