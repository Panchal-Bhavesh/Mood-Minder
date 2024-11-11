import React, { Fragment, useState, useEffect } from "react";
import { useSelector, useDispatch } from "react-redux";
import { useAlert } from "react-alert";
import MetaData from "../../Layout/MetaData";
import Loader from "../../Layout/Loader/Loader";
import { updateRoleAction, clearErrors } from "../../../actions/userAction";
import { UPDATE_USER_RESET } from "../../../constants/userConstants";
import "./UpdateRole.css";
import roleimg from "../../../images/login-g.png";
import Sidebar from "../Sidebar";

const UpdateRole = ({ history, match }) => {
    const dispatch = useDispatch();
    const alert = useAlert();

    const { error, isUpdated, loading } = useSelector((state) => state.profile);
    const [role, setRole] = useState("");

    const userId = match.params.id;

    useEffect(() => {
        if (error) {
            alert.error(error);
            dispatch(clearErrors());
        }

        if (isUpdated) {
            alert.success("User Role Updated Successfully");
            history.push("/admin/user");
            dispatch({ type: UPDATE_USER_RESET });
        }
    }, [dispatch, alert, error, history, isUpdated]);

    const submitHandler = (e) => {
        e.preventDefault();

        const userData = {
            role,
        };

        dispatch(updateRoleAction(userId, userData));
    };

    return (
        <Fragment>
            <MetaData title="Update Role" />
            {
                loading ? <Loader /> : (
                    <Fragment>
                        <Sidebar />
                        <div className="uroleheader">
                            <div className="vr_urole_line1"></div>
                            <h2 className='uroleh'><span> Update</span> <span className="urole-text">Role </span></h2>
                            <div className="vr_urole_line2"></div>
                        </div>

                        <div className="updateRoleContainer">
                            <form className="updateRoleForm"
                                onSubmit={submitHandler}>
                                <div className="row_urole">
                                    <div className="col-1_urole">
                                        <select
                                            name="Role"
                                            className="in1_urole"
                                            id="Role"
                                            value={role}
                                            onChange={value => setRole(value.target.value)}
                                        >
                                            <option>Select Role</option>
                                            <option value="admin">Admin</option>
                                            <option value="user">User</option>
                                        </select>
                                        <button
                                            type="submit"
                                            className="urole-btn"
                                        >
                                            Update
                                        </button>
                                    </div>
                                    <div className="vr_urole_line"></div>
                                    <div className="col-2_urole">
                                        <img src={roleimg} alt="Login-g" />
                                    </div>
                                </div>
                            </form>
                        </div>
                        {/* 
                        <div className="updateRoleContainer">
                            <div className="updateRoleBox">
                                <h2 className="updateRoleHeading">Update Role</h2>
                                <form
                                    className="updateRoleForm"
                                    onSubmit={submitHandler}
                                >
                                    <div className="updateRoleItem">
                                        <label>Role</label>
                                        <input
                                            type="text"
                                            placeholder="Enter Role"
                                            required
                                            value={role}
                                            onChange={(e) => setRole(e.target.value)}
                                        />
                                    </div>

                                    <button
                                        type="submit"
                                        className="updateRoleButton"
                                    >
                                        Update
                                    </button>
                                </form>
                            </div>
                        </div> */}
                    </Fragment>
                )
            }
        </Fragment>
    );
}

export default UpdateRole