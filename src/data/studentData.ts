export interface Student{
    id: number;
    name: string;
    age: number;
    DOB: string;
    address: string;
    phoneno: string; 
    email: string;
    grade: string;
}

export const studentsDetail: Student[] = [
    { id: 1, name: "Ravi Kumar", age: 28, DOB: "1995-05-15", address: "123 Main St", phoneno: "9876543210", email: "ravi@example.com", grade: "A" },
    { id: 2, name: "Anu Sharma", age:32, DOB: "1991-08-22", address: "456 Elm street", phoneno: "8765432109", email: "anu@example.com", grade: "B" },
    { id: 3, name:"Kumar Reddy", age: 30, DOB: "1993-12-10", address: "789 Oak Avenue", phoneno: "7654321098", email: "kumar@example.com", grade: "A" },
    { id: 4, name: "Priya Patel", age: 26, DOB: "1997-03-18", address: "321 Pine Road", phoneno: "6543210987", email: "priya@example.com", grade: "A" },
    { id: 5, name: "Suresh Gupta", age: 35, DOB: "1988-11-05", address: "654 Cedar Lane", phoneno: "5432109876", email: "suresh@example.com", grade: "B" },
    { id: 6, name:"Meera Nair", age: 29, DOB: "1994-07-20", address: "987 Maple Drive", phoneno: "4321098765", email: "meera@example.com", grade: "A" },
    { id: 7, name: "Rajesh Kumar", age: 27, DOB: "1996-09-12", address: "555 Birch Street", phoneno: "3210987654", email: "rajesh@example.com", grade: "B" },
    { id: 8, name: "Sneha Reddy", age: 31, DOB: "1992-04-25", address: "777 Willow Avenue", phoneno: "2109876543", email: "sneha@example.com", grade: "A" },
];
