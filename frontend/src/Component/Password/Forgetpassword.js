import React, { Fragment, useEffect, useState } from "react";
import "./forgetpassword.css";
import { useAlert } from "react-alert";
import { useDispatch, useSelector } from "react-redux";
import { forgetPasswordAction, clearErrors } from "../../actions/userAction";
import forgotpassimg from "../../images/forgotpass.png";
import MetaData from "../Layout/MetaData";
import Loader from "../Layout/Loader/Loader";

function Forgetpassword() {
  const dispatch = useDispatch();
  const alert = useAlert();

  const { error, message, loading } = useSelector((state) => state.forgetpassword);

  const [email, setEmail] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();

    const userData = { email };

    console.log(userData);
    dispatch(forgetPasswordAction(userData));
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
    <MetaData title="Forget Password" />
    {
      loading ? <Loader />
        :
        (
          <Fragment>
            <div className="FPheader">
              <div className="vr_FP_line1"></div>
              <h2 className='FPh'><span>Forget</span> <span className="FP-text">Password</span></h2>
              <div className="vr_FP_line2"></div>
            </div>
            <div className="container_FP">
              <div className="row_FP">
                <div className="col-1_FP">
                  <div className="forgetpasswordform-page">
                    <div className="forgetpassword-form">
                      {/* <h2 className="fp1">FORGET PASSWORD</h2> */}
                      <form onSubmit={handleSubmit}>
                        <input
                          type="text"
                          placeholder="Email Id"
                          className="in1_FP"
                          required
                          value={email}
                          onChange={(event) => setEmail(event.target.value)}
                        />
                        <button type="submit" className="submit-btn">
                          Submit
                        </button>
                        <a href="/login">Back to Login page</a>
                      </form>
                    </div>
                  </div>
                </div>
                <div className="vr_FP"></div>
                <div className="col-2_FP">
                  <img src={forgotpassimg} alt="signup-g" />
                </div>
              </div>
            </div>
          </Fragment>
        )
    }
  </Fragment>
};

export default Forgetpassword;
