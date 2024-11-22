import React from "react"
import { useSelector } from 'react-redux';
import "./Header.css"
import useScript from '../../useScript.js';
import navlogo from "./navlogo.png";

const Header = () => {

    const { isAuthenticated } = useSelector((state) => state.user);

    useScript('https://kit.fontawesome.com/496f1931e8.js');
    return (
        <nav>
            <a href="/" className="logo">
                <div className="nav-logo"><img src={navlogo} alt="logo" /></div>
                <div className="mood"> Mood </div> <div className="minder">  Minder </div>
            </a>
            {
                isAuthenticated ? (
                    <ul className="nav-links">
                        <li className="link"><a href="/">Home</a></li>
                        <li className="link"><a href="/music">Music</a></li>
                        <li className="link"><a href="/food">Food</a></li>
                        <li className="link"><a href="/activity">Activity</a></li>
                        <li className="link"><a href="/feed">Feedback</a></li>
                    </ul>

                ) : (
                    <div></div>
                )
            }


        </nav>
    )
};

export default Header;