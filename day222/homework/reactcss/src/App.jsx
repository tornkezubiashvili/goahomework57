import Header from "../Header"
import { BrowserRouter, Routes, Route, Link } from 'react-router-dom';
import Register from "./component/Register";
import Login from "./component/Login";
import Footer from "../Footer";
import Homepaje from "../Homepaje";
import { useState, createContext, useContext } from "react";

export const UserContext = createContext()


function App() {
    // const [user, setUser] = useState({
    //     name: "",
    //     surname: "",
    //     email: "",
    //     password: "",
    //     bolean: false

    // });
    const [user, setUser] = useState([]);
    const [userkey, setuserkey] = useState(0);
    localStorage.setItem("user", JSON.stringify(user));
    const data = JSON.parse(localStorage.getItem("user"));



    return (
        <>

            <UserContext.Provider value={{ user, setUser, userkey, setuserkey }}>
                <BrowserRouter>
                    <Header />
                    <Routes>
                        <Route path="/" element={<Homepaje />} />
                        <Route path="/register" element={<Register />} />
                        <Route path="/Login" element={<Login />} />
                    </Routes>
                    <Footer />
                </BrowserRouter>
            </UserContext.Provider>

        </>
    )
}

export default App
