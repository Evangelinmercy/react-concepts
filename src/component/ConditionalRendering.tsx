import {useState} from 'react'; 

// Login Status Component
function ConditionalRendering() {
        const [isLoggedIn, setIsLoggedIn] = useState<boolean>(false)

    return (
        <>
        <div className='card'>
            <h1>{isLoggedIn ? "isLoggedIn" : "isLoggedOut" }</h1>
            <h1>{isLoggedIn ? <p>Welcome!</p> : <p>Please log in.</p>}</h1>

            <button onClick={() => setIsLoggedIn(!isLoggedIn)}>Toggle Login Status</button>
        </div>
        </>
    )
}export default ConditionalRendering;