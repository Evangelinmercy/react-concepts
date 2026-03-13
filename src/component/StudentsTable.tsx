import { useState } from "react"
import type{ Student } from "../data/studentData"
import { studentsDetail as studentData } from "../data/studentData"


function StudentsTable(){
    const [students, setStudents]  = useState<Student[]>(studentData)
    return(
    
        <div className="Students_table">
            <h2>Students List</h2>

             <table border={2} cellPadding={10}>
            <thead>
                <tr>
                    <th>ID</th>
                    <th>Name</th>
                    <th>Age</th>
                    <th>DOB</th>
                    <th>Address</th>
                    <th>Phone No</th>
                    <th>Email</th>
                    <th>Grade</th>
                </tr>
            </thead>

            <tbody>
                {
                    students.map((std) => (
                        <tr key={std.id}>
                            <td>{std.id}</td>
                            <td>{std.name}</td>
                            <td>{std.age}</td>
                            <td>{std.DOB}</td>
                            <td>{std.address}</td>
                            <td>{std.phoneno}</td>
                            <td>{std.email}</td>
                            <td>{std.grade}</td>
                        </tr>
                    )
                    )
                }
            </tbody>
          </table>
        </div>
    )
}

export default StudentsTable;