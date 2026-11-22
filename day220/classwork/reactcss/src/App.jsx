import Header from "../Header"
import { BrowserRouter, Routes, Route, Link } from 'react-router-dom';
import Register from "./component/Register";
import Login from "./component/Login";
import Footer from "../Footer";
import Homepaje from "../Homepaje";


function App() {
    return (
        <>
            <BrowserRouter>
                <Header />
                <Routes>
                    <Route path="/" element={<Homepaje />} />
                    <Route path="/register" element={<Register />} />
                    <Route path="/Login" element={<Login />} />
                </Routes>
                <Footer />
            </BrowserRouter>
        </>
    )
}

export default App
