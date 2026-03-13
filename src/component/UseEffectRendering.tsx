import { useState, useEffect } from "react";

type User ={
    id: number;
    name: string;
    username: string;
    email: string;
    phone: string;
    website: string;
}

function UseEffectRendering(){

    const [users, setUsers] = useState<User[]>([]);
    const [loading, setLoading] = useState<boolean>(true);

    // useEffect(()=>{  basic structure of useEffect Hook
    //     fetch()
    //     .then()
    //     .then(()=>{})
    //     .catch();
    // }, []);

    useEffect(()=>{
        fetch("https://jsonplaceholder.typicode.com/users")
        .then((res)=>{return res.json()})
        .then((data:User[])=>{
            setUsers(data);
            setLoading(false);
        })
        .catch(()=>setLoading(false));
    }, []);
    return(
    
      <div className="container mt-5">
        <h2 className="text-center mb-4">User List</h2>

        {
            loading?(
                <div className="text-center">
                    <div className="spinner-border text-primary"></div>
                </div>
            ):(
                // <table className="table table-bordered table-hover table-striped">
                //     <thead className="table-dark">
                //         <tr>
                //             <th>ID</th>
                //             <th>Name</th>
                //             <th>Username</th>
                //             <th>Email</th>
                //             <th>Phone</th>
                //             <th>Website</th>
                //         </tr>
                //     </thead>

                //     <tbody>
                //         {users.map((user)=>( //user - is the parameter which is used to access each user object in the users array.
                //             <tr key={user.id}>
                //                 <td>{user.id}</td>
                //                 <td>{user.name}</td>
                //                 <td>{user.username}</td>
                //                 <td>{user.email}</td>
                //                 <td>{user.phone}</td>
                //                 <td>{user.website}</td>
                //             </tr>
                //         ))}
                //     </tbody>
                // </table>

                <div className="row">
          {users.map((user) => (
            <div className="col-md-4 mb-4" key={user.id}>
              <div className="card h-100 shadow">
                <div className="card-body">
                  <h5 className="card-title">{user.name}</h5>
                  <h6 className="card-subtitle mb-2 text-muted">
                    @{user.username}
                  </h6>

                  <p className="card-text">
                    <strong>Email:</strong> {user.email}
                    <br />
                    <strong>Phone:</strong> {user.phone}
                    <br />
                    <strong>Website:</strong> {user.website}
                  </p>
                </div>

                <div className="card-footer text-center">
                  <button className="btn btn-primary btn-sm">
                    View Profile
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>

            )
        }
      </div>
     
    )
}
export default UseEffectRendering