let students = [
  { id: 1, name: "Nguyen Van An", age: 20, gpa: 8.5, status: "active" },
  { id: 2, name: "Tran Thi Bich", age: 17, gpa: 7.2, status: "active" },
  { id: 3, name: "Le Hoang Cuong", age: 22, gpa: 9.1, status: "inactive" },
  { id: 4, name: "Pham Thi Dung", age: 19, gpa: 6.8, status: "active" },
]
let index = 5;

const showMenu = () => {
  let choice;

  do {
    choice = +prompt(`
    ========= STUDENT MANGEMENT SYSTEM =========
      1. Create Student
      2. Read All Students
      3. Filter Scholarship Candidates (GPA >= 8.0)
      4. Update Student Profile
      5. Delete Record
      6. Compliance Verification
      7. Academic Statistics
      8. Data Normalization
      0. Exit
    ============================================
      Select function (0-8):
    `);

    if (isNaN(choice) || choice < 0 || choice > 8) {
      alert("Invalid choice! Please select from 0 to 8.");
    }

  } while (isNaN(choice) || choice < 0 || choice > 8);

  return choice;
};
///  create student ///
const createStudent = () => {
  let name = prompt("Enter student name:");
  if (name.trim() === "") {
    return alert("Student name cannot be empty!");
  }
  let age = parseInt(prompt("Enter student age:"));
  if (isNaN(age) || age < 0) {
    return alert("Invalid age!");
  }
  let gpa = parseFloat(prompt("Enter student GPA (0 - 10.0):"));
  if (isNaN(gpa) || gpa < 0 || gpa > 10) {
    return alert("Invalid GPA! Must be between 0 and 10.0");
  }
  let status = prompt("Enter student status (active/inactive):");
  if (status !== "active" && status !== "inactive") {
    return alert("Invalid status! Must be 'active' or 'inactive'.");
  }

  let newStudent = {
    id: index++,
    name: name,
    age: age,
    gpa: gpa,
    status: status
  }
  students.push(newStudent);
  if (students.length === 1) {
    alert("Student created successfully!");
  }
  alert(`Student created with ID\n: ${newStudent.id} | Name: ${newStudent.name} | Age: ${newStudent.age} | GPA: ${newStudent.gpa} | Status: ${newStudent.status}`);

}

/// Read All Students ///
const readAllStudents = () => {
  let newArr = students.map(student => `ID: ${student.id} | Name: ${student.name} | Age: ${student.age} | GPA: ${student.gpa} | Status: ${student.status}`);
  let result = `
===== ALL STUDENTS =====
--------------------------------------------
${newArr.join('\n')}
--------------------------------------------
Total: ${students.length} student(s)
`;

  alert(result);
};


/// fiter Scholarship Candidates ///
const fiterScholarshipCandidates = () => {
  let schoLarshiplist = students.filter(student => student.gpa >= 8.0);
  let newArr = schoLarshiplist.map(student => `ID: ${student.id} | Name: ${student.name} | Age: ${student.age} | GPA: ${student.gpa} | Status: ${student.status}`);
  let result = `
===== SCHOLARSHIP CANDIDATES (GPA >= 8.0) =====
--------------------------------------------
${newArr.join('\n')}
--------------------------------------------
Total: ${schoLarshiplist.length} student(s)
`;
  alert(result);
}


/// Update student profile ///
const updateStudent = () => {
  const id = +prompt("Enter student ID to update:");
  if (isNaN(id)) { return alert("Invalid student ID!"); }
  const studentIndex = students.findIndex(students => students.id === id);
  if (studentIndex === -1) { return alert("Student not found!"); }
  alert(`ID: ${students[studentIndex].id} | Name: ${students[studentIndex].name} | Age: ${students[studentIndex].age} | GPA: ${students[studentIndex].gpa} | Status: ${students[studentIndex].status}`);
  let newName = prompt(`Enter new name (${students[studentIndex].name}):`);
  let newGPA = +prompt(`Enter new GPA (0 - 10.0) (${students[studentIndex].gpa}):`);
  if (isNaN(newGPA) || newGPA < 0 || newGPA > 10) {
    return alert("Invalid GPA! Must be between 0 and 10.0");
  }
  students[studentIndex].name = newName;
  students[studentIndex].gpa = newGPA;
  alert(`Student updated successfully!\nID: ${students[studentIndex].id} | Name: ${students[studentIndex].name} | Age: ${students[studentIndex].age} | GPA: ${students[studentIndex].gpa} | Status: ${students[studentIndex].status}`);

}

/// Delete Record ///
const deleteStudent = () => {
  const id = +prompt("Enter student ID to delete:");
  if (isNaN(id)) { return alert("Invalid student ID!"); }
  const studentIndex = students.findIndex(student => student.id === id);
  if (studentIndex === -1) { return alert("Student not found!"); }
  const confirmDelete = prompt(`
    Are you sure you want to delete ?
    ID: ${students[studentIndex].id} | Name: ${students[studentIndex].name} | Age: ${students[studentIndex].age} | GPA: ${students[studentIndex].gpa} | Status: ${students[studentIndex].status}
    Enter 'yes' to confirm or anything else to cancel:
    `)
  if (confirmDelete !== "yes") {
    return alert("Deletion cancelled.");
  }
  students = students.filter(student => student.id !== id);
  alert(`Student ${students[studentIndex].name} has been deleted.`);
}

/// Compliance Verification ///
const complianceVerification = () => {
  const hasMinor = students.some(student => student.age < 18);
  const minors = students.filter(student => student.age < 18);
  const totalActive = students.every(student => student.status === "Active");

  let result = `
===== COMPLIANCE VERIFICATION =====
--------------------------------------------
Has Minor Students 18: ${hasMinor ? "Yes" : "No"}
Minors found:
--> ${minors.map(minor => `${minor.name} (Age: ${minor.age})`)}
All students have "Active" status: ${totalActive ? "Yes" : "No"}
Inactive students:
--> ${students.filter(student => student.status !== "active").map(student => `${student.name} (Status: ${student.status})`)}
--------------------------------------------
`;
  alert(result);
}


/// Academic Statistics ///
const academicStatistics = () => {
  const totalGpa = students.reduce((sum, student) => sum + student.gpa, 0);
  const averageGpa = totalGpa / students.length;
  const highestGpa = students.reduce((max, student) => student.gpa > max.gpa ? student : max);
  const lowestGpa = students.reduce((min, students) => students.gpa < min.gpa ? students : min);

  let result = `
===== ACADEMIC STATISTICS =====
--------------------------------------------
Total Students: ${students.length}
Total GPA sum: ${totalGpa.toFixed(2)}
Average GPA: ${averageGpa.toFixed(2)}

Highest GPA: ${highestGpa.name}(${highestGpa.gpa})
Lowest GPA: ${lowestGpa.name}(${lowestGpa.gpa})
--------------------------------------------
`;
  alert(result);
}



/// Data Normalization ///
const dataNormalization = () => {
  const newListStudents = students.map(student => ({
    ...student, name: student.name.toLocaleUpperCase()
  }));
  const result = `
  ==== NORMALIZED DATA (UPPERCASE NAMES) ====
${newListStudents.map(student => `ID: ${student.id}, Name: ${student.name}, Age: ${student.age}, GPA: ${student.gpa}, Status: ${student.status}`).join('\n')}
  =========================================
  Total: ${newListStudents.length} students(s)
  `
  alert(result);
}


const main = () => {
  let condition = true;
  while (condition) {
    switch (showMenu()) {
      case 1: {
        createStudent();
      }
        break;
      case 2:
        readAllStudents();
        break;

      case 3:
        fiterScholarshipCandidates();
      case 4:
        updateStudent();
        break;
      case 5:
        deleteStudent();
        break;
      case 6:
        complianceVerification();
        break;
      case 7:
        academicStatistics();
        break;
      case 8:
        dataNormalization();
        break;
      case 0:
        alert("Goodbye! Thank you for using the Student Management System.");
        condition = false;
        break;

      default:
        break;
    }

  }
}
main();