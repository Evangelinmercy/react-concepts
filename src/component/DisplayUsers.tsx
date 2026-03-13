import React from "react";
import usersData from '../data/user.json';

type User ={
     id : number;
     name: string;
     email: string;
     age:number;
}

// const json: type User[] = call the user data from json file
const users: User[] = usersData; //users: variable (you can give any variable)
//Function component to display the users data in a table format
// const App: React.FC = () => { // Define the type for users data};
function DisplayUsers() {
        return (
        <div style={{padding: "20px"}}>
            <h1>User List</h1>
            <table border={2} cellPadding={10} cellSpacing={10}>
                <thead>
                    <tr>
                        <th>ID</th>
                        <th>Name</th>
                        <th>Email</th>
                        <th>Age</th>
                    </tr>
                </thead>
                <tbody>
                    {users.map(user => ( // mapping through the users data and displaying it in the table rows
                        <tr key={user.id}>
                            <td>{user.id}</td>
                            <td>{user.name}</td>
                            <td>{user.email}</td>
                            <td>{user.age}</td>
                        </tr>
                    ))}
                </tbody>
            </table>
        </div>
    );
}export default DisplayUsers;