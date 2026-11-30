import React, { useContext } from 'react'
import { UserContext } from '../../context/UserContext';
import { ThemeContext } from '../../context/ThemeContext';

export default function ContactUs() {
    const userContext = useContext(UserContext);
    const themeContext = useContext(ThemeContext);
    return <>
        <h3>This is ContactUs Component</h3>

        <div>Logged in User: {userContext.user.name}</div>
        <button className="btn btn-primary"
            onClick={() => userContext.setLoggedinUser('Sanjay Kumar')}>Login</button>
        <hr />

        <div>Current Theme: {themeContext.theme}</div>
        <button className="btn btn-primary" onClick={themeContext.toggleTheme}>toggle theme</button>
    </>
}
