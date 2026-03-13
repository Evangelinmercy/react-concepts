import { useState } from "react";
function ListRendering() {

    interface StudentsDetails {
      id: number;
      name: string;
      age: number;
      course: string;
    }
  const [studentsList, setStudentsList] = useState<StudentsDetails[]>([
    { id: 1, name: "Ravi", age: 20, course: "React" },
    { id: 2, name: "Anu", age: 22, course: "Angular" },
    { id: 3, name: "Kumar", age: 21, course: "Node.js" },
    { id: 4, name: "Priya", age: 23, course: "Vue.js" },
    { id: 5, name: "Suresh", age: 24, course: "Python" },
    { id: 6, name: "Divya", age: 20, course: "Java" },
    { id: 7, name: "Arun", age: 22, course: "MERN Stack" },
    { id: 8, name: "Meena", age: 21, course: "UI/UX" },
    { id: 9, name: "Vijay"  , age: 25, course: "Data Science" },
    { id: 10, name: "Kavya", age: 23, course: "Full Stack" },
  ]);
  return (
    <>
      <div>
        <h2>Students List</h2>
        <button onClick={() => setStudentsList([
          ...studentsList, //spread operator to add new student to the existing list 
          { id:studentsList.length + 1, name: "Rohit", age: 26, course: "Devops"}
        ])
        }>Add Students</button>

        <table border={1} cellPadding={10}>
          <thead>
            <tr>
              <th>ID</th>
              <th>NAME</th>
              <th>AGE</th>
              <th>COURSE</th>
            </tr>
          </thead>
          <tbody>
            {
              studentsList.map((studentsDetails) => (
                <tr key={studentsDetails.id}>
                  <td>{studentsDetails.id}</td>
                  <td>{studentsDetails.name}</td>
                  <td>{studentsDetails.age}</td>
                  <td>{studentsDetails.course}</td>
                </tr>
              ))
            }
          </tbody>
        </table>
      </div>
    </>
  );
}
export default ListRendering;
