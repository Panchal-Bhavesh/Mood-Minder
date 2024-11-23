import React, { Fragment, useState } from "react";
// import { useSelector } from "react-redux";
import { useAlert } from "react-alert";
import MetaData from "../Layout/MetaData";
import signupimg from "../../images/signup-g.png";
import "./Register.css";
const Register = ({ history }) => {

    const alert = useAlert();

    // const { user = {} } = useSelector(state => state);
    // const { error, isAuthenticated } = user;

    const [name, setName] = useState("");
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [phone, setPhone] = useState("");
    const [gender, setGender] = useState("");
    const [dob, setDob] = useState("");

    const [avatar, setAvatar] = useState("/Profile.png");
    const [avatarPreview, setAvatarPreview] = useState("/Profile.png");

    const registerDataChange = (e) => {

        const reader = new FileReader();

        reader.onload = () => {
            if (reader.readyState === 2) {
                setAvatarPreview(reader.result);
                setAvatar(reader.result);
            }
        };

        reader.readAsDataURL(e.target.files[0]);

    };

    //DOB Validation  //1
    const validateDOB=(dob) =>{
        const selectedDate = new Date(dob);
        const  currentDate = new Date();
        if (selectedDate > currentDate){
            return false;
        }
        return true;
    };

    const signup = (e) => {
        e.preventDefault();  //2

        if (!validateDOB(dob)){  //3
            alert.error("Date of Birth cannot be in the future.");
            return;
        }

        if(avatar === "/Profile.png"){  //4
            alert.error("Please upload a profile image.");
            return;
        }

        const data = {
            name,
            email,
            password,
            phone,
            gender,
            dob,
            avatar
        };
    
        sessionStorage.setItem("RegisterInfo", JSON.stringify(data));
        history.push("/q1")

        alert.success("Hooray! You did it!");

    };
    
    return (
        <Fragment>
            <MetaData title="Register" />
            <div className="registerheader">
                <div className="vr_register_line1"></div>
                <h2 className='registerh'><span>Registration</span> <span className="register-text">Form</span></h2>
                <div className="vr_register_line2"></div>
            </div>

            <div className="container_registration">
                <form onSubmit={signup} encType="multipart/form-data">
                    <div className="row_registration">
                        <div className="col-1_registration">
                            <input
                                className="in1_registration"
                                type="text"
                                placeholder="Name"
                                required
                                value={name}
                                name="name"
                                onChange={value => setName(value.target.value)}
                            />
                            <input
                                className="in1_registration"
                                type="text"
                                placeholder="Email Id"
                                required
                                value={email}
                                name="email"
                                onChange={value => setEmail(value.target.value)}
                            />
                            <input
                                className="in1_registration"
                                type="text"
                                placeholder="Phone"
                                required
                                value={phone}
                                name="phone"
                                onChange={value => setPhone(value.target.value)}
                            />
                            <input
                                className="in1_registration"
                                type="password"
                                placeholder="Password"
                                required
                                value={password}
                                name="password"
                                onChange={value => setPassword(value.target.value)}
                            />
                            <select
                                className="in1_registration"
                                name="gender"
                                id="gender"
                                value={gender}
                                onChange={value => setGender(value.target.value)}
                            >
                                <option value="">Gender</option>
                                <option value="male">Male</option>
                                <option value="female">Female</option>
                                <option value="other">Other</option>
                            </select>
                            <input
                                className="in1_registration"
                                type="date"
                                placeholder="Date Of Birth"
                                value={dob}
                                name="dob"
                                onChange={value => setDob(value.target.value)}
                                required
                            />
                            <div id="RegisterProfileImage">
                                <img src={avatarPreview} alt="Avatar Preview" />
                                <input
                                    type="file"
                                    name="avatar"
                                    accept="image/*"
                                    onChange={registerDataChange}
                                />
                            </div>
                            <button type="submit" className="signup-btn">Next</button>
                            <p>Already have an account? <a href="/login">Login</a></p>
                        </div>
                        <div className="vr_registration"></div>
                        <div className="col-2_registration">
                            <img src={signupimg} alt="signup-g" />
                        </div>
                    </div>
                </form>
            </div >
        </Fragment >
    );
}

export default Register;
