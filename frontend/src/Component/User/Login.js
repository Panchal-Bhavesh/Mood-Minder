import React, { Fragment, useEffect, useState } from "react";
import "./Login.css";
import "../../Container.css"
import MetaData from "../Layout/MetaData";
import loginp from "../../images/login-g.png"
import { clearErrors, loginAction } from "../../actions/userAction";
import { useDispatch, useSelector } from "react-redux";
import { useAlert } from "react-alert";

const Login = ({ history }) => {

    const dispatch = useDispatch();
    const alert = useAlert();

    const { error, isAuthenticated } = useSelector((state) => state.user);

    const [loginEmail, setLoginEmail] = useState("");
    const [loginPassword, setLoginPassword] = useState("");

    const loginSubmit = (e) => {
        e.preventDefault();
        console.log('Form Submitted');
        dispatch(loginAction(loginEmail, loginPassword));

    };

    useEffect(() => {
        if (error) {
            alert.error(error);
            dispatch(clearErrors());
        }

        if (isAuthenticated) {
            alert.success("Logged In Successfully");

            // Increment login count in localStorage
            // const loginCount = parseInt(localStorage.getItem("loginCount")) || 0;
            // localStorage.setItem("loginCount", loginCount + 1);

            history.push("/account");
        }
    }, [dispatch, error, alert, history, isAuthenticated]);



    return <Fragment>
        <MetaData title="Login" />
        <div className="loginheader">
            <div className="vr_login_line1"></div>
            <h2 className='loginh'><span> Login</span> <span className="login-text">Form </span></h2>
            <div className="vr_login_line2"></div>
        </div>

        <div className="container_login">
            <form onSubmit={loginSubmit}>
                <div className="row_login">
                    <div className="col-1_login">

                        <input
                            className="in1_login"
                            type="email"
                            placeholder="Email"
                            required
                            value={loginEmail}
                            onChange={(e) => setLoginEmail(e.target.value)}
                        /><br />
                        <input
                            className="in1_login"
                            type="password"
                            placeholder="Password"
                            required
                            value={loginPassword}
                            onChange={(e) => setLoginPassword(e.target.value)}
                        /><br />
                        <button type="submit" value="login" className="login-btn">Login</button>

                        <p>Don't have an account? <a href="/register"> Signup</a><br />
                            <a href="/forgetpassword">Forget Password ?</a></p>
                    </div>
                    <div className="vr_login"></div>
                    <div className="col-2_login">
                        <img src={loginp} alt="Login-g" />
                    </div>
                </div>
            </form>
        </div>
    </Fragment>
};

export default Login;    