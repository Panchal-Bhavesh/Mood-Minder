
import React, { Fragment, useEffect, useState } from "react";
import "./resetpassword.css";
import MetaData from "../Layout/MetaData";
import { useAlert } from "react-alert";
import { useDispatch } from "react-redux";
import { resetPasswordAction, clearErrors } from "../../actions/userAction";
import { useSelector } from "react-redux";
import resetpass from "../../images/resetpass.png"
import Loader from "../Layout/Loader/Loader";

function Resetpassword() {

  const alert = useAlert()
  const dispatch = useDispatch();

  const { error, message, loading } = useSelector((state) => state.forgetpassword);

  const [newPassword, setNewPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");

  const handleSubmit = (event) => {
    event.preventDefault();
    if (newPassword !== confirmPassword) {
      alert("Passwords do not match");
    }

    const userData = { newPassword, confirmPassword };
    dispatch(resetPasswordAction(userData));

  };

  useEffect(() => {
    if (error) {
      alert.error(error);
      dispatch(clearErrors());
    }
    if (message) {
      alert.success(message);
    }
  }, [dispatch, error, alert, message]);

  return <Fragment>
    <MetaData title="Reset Password" />
    {
      loading ? (
        <Loader />
      ) : (
        <Fragment>
          <div className="resetheader">
            <div className="vr_reset_line1"></div>
            <h2 className='reseth'><span>Reset</span> <span className="reset-text">Password</span></h2>
            <div className="vr_reset_line2"></div>
          </div>
          <div className="container_reset">
            <div className="row_reset">
              <div className="col-1_reset">
                <div className="resetpasswordform-page">
                  <div className="resetpassword-form">
                    {/* <h2>Reset Password</h2> */}
                    <form onSubmit={handleSubmit}>
                      <input
                        type="password"
                        placeholder="New Password"
                        className="in1_reset"
                        value={newPassword}
                        onChange={(e) => setNewPassword(e.target.value)}
                        required
                      />
                      <input
                        type="password"
                        placeholder="Confirm Password"
                        className="in1_reset"
                        value={confirmPassword}
                        onChange={(e) => setConfirmPassword(e.target.value)}
                        required
                      />
                      {error && <p className="error">{error}</p>}
                      <button type="submit" className="submit_reset-btn">
                        Submit
                      </button>
                    </form>
                  </div>
                </div>
              </div>
              <div className="vr_reset"></div>
              <div className="col-2_reset">
                <img src={resetpass} alt="signup-g" />
              </div>
            </div>
          </div>
        </Fragment >
      )
    }
  </Fragment >
};

export default Resetpassword;