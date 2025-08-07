let students = [];

function addStudent() {
    let id = document.getElementById("studentId").value;
    let name = document.getElementById("studentName").value;
    let age = document.getElementById("studentAge").value;
    let course = document.getElementById("studentCourse").value;

    if (id && name && age && course) {
        let student = { id, name, age, course };
        students.push(student);
        updateStudentList();
        alert("Student added successfully!");
    } else {
        alert("Please fill all fields.");
    }
}

function updateStudentList() {
    let tableBody = document.getElementById("studentTableBody");
    tableBody.innerHTML = "";
    students.forEach((s) => {
        let row = `<tr>
                        <td>${s.id}</td>
                        <td>${s.name}</td>
                        <td>${s.age}</td>
                        <td>${s.course}</td>
                   </tr>`;
        tableBody.innerHTML += row;
    });
}

function searchStudent() {
    let id = document.getElementById("searchId").value;
    let student = students.find(s => s.id === id);

    if (student) {
        document.getElementById("searchResult").innerText = `Found: ${student.name}, Age: ${student.age}, Course: ${student.course}`;
    } else {
        document.getElementById("searchResult").innerText = "Student not found!";
    }
}
