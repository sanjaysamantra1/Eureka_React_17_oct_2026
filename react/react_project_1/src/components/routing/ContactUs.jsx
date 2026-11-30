import React, { useContext } from 'react'
import { UserContext } from '../../context/UserContext';

export default function ContactUs() {
    const userContext = useContext(UserContext);
    return <>
        <h3>This is ContactUs Component</h3>
        <div>Logged in User: {userContext.user.name}</div>
        <button className="btn btn-primary" 
            onClick={()=>userContext.setLoggedinUser('Sanjay Kumar')}>Login</button>
    </>
}
