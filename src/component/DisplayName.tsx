import { useState } from "react";

function DisplayName() {
    const [name, setName] = useState<string>('');
    return(
        <>
        <input type="text" onChange={(e: React. ChangeEvent<HTMLInputElement>) => setName(e.target.value)} /> {/* parent element passing*/} 
        {/* parent to child element passing*/}
        <h1>Hello, {name}!</h1> {/* to child element */}
        </>
    )
}export default DisplayName;