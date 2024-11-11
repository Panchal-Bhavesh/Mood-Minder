import React, { Fragment, useEffect, useState } from "react";
import "./changepassword.css";
import { useAlert } from "react-alert";
import { useDispatch, useSelector } from "react-redux";
import { updatePasswordAction, clearErrors } from "../../actions/userAction";
import { UPDATE_PASSWORD_RESET } from "../../constants/userConstants";
import MetaData from "../Layout/MetaData";
import Loader from "../Layout/Loader/Loader";
import forgotpassimg from "../../images/forgotpass.png";

function ChangePassword({ history }) {
    const dispatch = useDispatch();
    const alert = useAlert();

    const { error, isUpdated, loading } = useSelector((state) => state.profile);

    const [oldPassword, setOldPassword] = useState("");
    const [newPassword, setNewPassword] = useState("");
    const [confirmPassword, setConfirmPassword] = useState("");

    const handleSubmit = (e) => {
        e.preventDefault();
        const userData = { oldPassword, newPassword, confirmPassword };
        dispatch(updatePasswordAction(userData));
    };

    useEffect(() => {
        if (error) {
            alert.error(error);
            dispatch(clearErrors());
        }

        if (isUpdated) {
            alert.success("Password Updated Successfully");

            history.push("/home");

            dispatch({ type: UPDATE_PASSWORD_RESET });

        }
    }, [dispatch, error, alert, isUpdated, history]);


    return (
        <Fragment>
            {
                loading ? (
                    <Loader />
                ) : (
                    <><MetaData title="Change Password" />
                        <div className="changepasswordheader">
                            <div className="vr_changepassword_line1"></div>
                            <h2 className='changepasswordh'><span>Change</span> <span className="changepassword-text">Password</span></h2>
                            <div className="vr_changepassword_line2"></div>
                        </div>

                        <div className="container_changepassword">
                            <div className="row_changepassword">
                                <div className="col-1_changepassword">
                                    <div className="changepasswordform-page">
                                        <div className="changepassword-form">
                                            {/* <h2>Change Password</h2> */}
                                            <form onSubmit={handleSubmit}>
                                                <input
                                                    type="password"
                                                    placeholder="Old Password"
                                                    className="in1_changepassword"
                                                    value={oldPassword}
                                                    onChange={(event) => setOldPassword(event.target.value)} />
                                                <br />
                                                <input
                                                    type="password"
                                                    placeholder="New Password"
                                                    className="in1_changepassword"
                                                    value={newPassword}
                                                    onChange={(event) => setNewPassword(event.target.value)} />
                                                <br />
                                                <input
                                                    type="password"
                                                    placeholder="Confirm Password"
                                                    className="in1_changepassword"
                                                    value={confirmPassword}
                                                    onChange={(event) => setConfirmPassword(event.target.value)} />
                                                <button type="submit" className="submit_changepassword-btn">
                                                    Submit
                                                </button>
                                            </form>
                                            <a href="/account">Back to Profile page</a>
                                        </div>
                                    </div>
                                </div>
                                <div className="vr_changepassword"></div>
                                <div className="col-2_changepassword">
                                    <img src={forgotpassimg} alt="signup-g" />
                                </div>
                            </div>
                        </div></>
                )
            }
        </Fragment>
    );
}

export default ChangePassword;