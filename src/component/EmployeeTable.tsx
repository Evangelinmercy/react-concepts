import { useState } from "react"
import type{ Employee } from "../data/employeeData"
import { employeesDetail as employeeData } from "../data/employeeData"


function EmployeeTable(){
    const [employees, setEmployees] =useState<Employee[]>(employeeData)
    return(
        <div className="Employee_table">
          <h2>Employee List</h2>

          <table border={2} cellPadding={10}>
            <thead>
                <tr>
                    <th>ID</th>
                    <th>Name</th>
                    <th>Age</th>
                    <th>Department</th>
                    <th>Salary (₹)</th>
                </tr>
            </thead>

            <tbody>
                {
                    employees.map((emp) => (
                        <tr key={emp.id}>
                            <td>{emp.id}</td>
                            <td>{emp.name}</td>
                            <td>{emp.age}</td>
                            <td>{emp.department}</td>
                            <td>{emp.salary}</td>
                        </tr>
                    )
                    )
                }
            </tbody>
          </table>
        </div>
    )
}
export default EmployeeTable;