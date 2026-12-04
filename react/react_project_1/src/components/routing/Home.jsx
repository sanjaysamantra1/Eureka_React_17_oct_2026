import { useContext } from "react"
import { UserContext } from "../../context/UserContext"
import Counter from "../redux/Counter";
import ToDoList from "../redux/ToDoList";
import UseReducerDemo from "../hooks/UseReducerDemo";
import CountryList from "../graphql/CountryList";
import CounterDemo from "../state/CounterDemo";

export default function Home() {
    /* const str = "This is Home Component..."
    var a = 10;
    var b = 20;
    if (a == b) {
        console.log("a is same as b")
    }
    const apiUrl = import.meta.env.VITE_API_URL;
    const environment = import.meta.env.VITE_APP_ENV; */

    const userContext = useContext(UserContext);
    return <>
        <h3>This is Home Component</h3>
        {/* <div>{environment} ----- {apiUrl}</div> */}
        {/* <div>Logged in User: {userContext.user.name}</div> */}
        {/* <Counter/> */}
        {/* <ToDoList/> */}
        {/* <UseReducerDemo/> */}
        {/* <CountryList /> */}
        <CounterDemo />
    </>
}
