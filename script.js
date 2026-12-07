// Get the form and table body
const studentForm = document.getElementById("studentForm");
const studentList = document.getElementById("studentList");

// Store student details
let students = [];

// Handle form submission
studentForm.addEventListener("submit", function (event) {

    // Prevent page refresh
    event.preventDefault();

    // Get form values
    const name = document.getElementById("name").value.trim();
    const age = document.getElementById("age").value;
    const course = document.getElementById("course").value;
    const email = document.getElementById("email").value.trim();

    // Get selected gender
    const genderElement = document.querySelector(
        'input[name="gender"]:checked'
    );

    if (!genderElement) {
        alert("Please select your gender.");
        return;
    }

    const gender = genderElement.value;

    // Create student object
    const student = {
        name: name,
        age: age,
        course: course,
        gender: gender,
        email: email
    };

    // Add student to array
    students.push(student);

    // Display student records
    displayStudents();

    // Clear the form
    studentForm.reset();
});


// Function to display students
function displayStudents() {

    // Clear existing table rows
    studentList.innerHTML = "";

    // Loop through all students
    students.forEach(function (student, index) {

        // Create a new table row
        const row = document.createElement("tr");

        // Create cells safely using textContent
        [student.name, student.age, student.course,
            student.gender, student.email].forEach(function (value) {

            const cell = document.createElement("td");
            cell.textContent = value;
            row.appendChild(cell);
        });

        // Create action cell
        const actionCell = document.createElement("td");

        // Create delete button
        const deleteButton = document.createElement("button");
        deleteButton.textContent = "Delete";
        deleteButton.className = "delete-btn";

        // Delete student when clicked
        deleteButton.addEventListener("click", function () {
            deleteStudent(index);
        });

        actionCell.appendChild(deleteButton);
        row.appendChild(actionCell);

        // Add row to the table
        studentList.appendChild(row);
    });
}


// Function to delete a student
function deleteStudent(index) {

    // Remove the selected student
    students.splice(index, 1);

    // Refresh the table
    displayStudents();
}