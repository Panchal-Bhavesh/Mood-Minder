import React, { Fragment, useEffect, useState } from "react";
import MetaData from "../../Layout/MetaData";
import Loader from "../../Layout/Loader/Loader";
import { useSelector, useDispatch } from "react-redux";
import Sidebar from "../Sidebar";
import { useAlert } from "react-alert";
import "./UpdateActivity.css";
import { clearErrors, updateActivityAction } from "../../../actions/activityAction";

const UpdateActivity = ({ match, history }) => {
    const dispatch = useDispatch();
    const alert = useAlert();

    const { error, loading, isUpdated } = useSelector((state) => state.activity);
    const { error : activityError,activity : activityDetails } = useSelector((state) => state.activityDetails);

    const [name, setName] = useState("");
    const [type, setType] = useState("");
    const [description, setDescription] = useState("");
    const [ activity, setActivity] = useState("");
    const [ activityPreview, setActivityPreview] = useState("/Profile.png");

    const activityDataChange = (e) => {
        const reader = new FileReader();

        reader.onload = () => {
            if (reader.readyState === 2) {
                setActivityPreview(reader.result);
                setActivity(reader.result);
            }
        };

        reader.readAsDataURL(e.target.files[0]);
    };

    const whether = 're0';  
    const ActivityId = match.params.id;

    const update = (e) => {
        e.preventDefault();

        const myForm = new FormData();

        myForm.set("name", name);
        myForm.set("type", type);
        myForm.set("description", description);
        myForm.set("image", activity);
        myForm.set("whether",whether);

        dispatch(updateActivityAction(ActivityId, myForm));

    };


    useEffect(() => {


        if (activityError) {
            alert.error(activityError);
            dispatch(clearErrors());
        }

        if (activityDetails) {
            setName(activityDetails.name);
            setType(activityDetails.type);
            setDescription(activityDetails.description);
        }

        if (error) {
            alert.error(error);
            dispatch(clearErrors());
        }

        if (isUpdated) {
            alert.success("Activity updated successfully");
            dispatch({ type: "UPDATE_ACTIVITY_RESET" });
            history.push("/admin/activity");
        }

    }, [dispatch, alert, error, isUpdated, history, activityError, activityDetails, ActivityId]);

    return (
        <Fragment>
            <MetaData title="Users" />
            {loading ? (
                <Loader />
            ) : (
                <Fragment>
                    <Sidebar />
                    <div className="updateActivityheader">
                        <div className="vr_updateActivity_line1"></div>
                        <h2 className='updateActivityh'><span> Update</span> <span className="updateActivity-text">Activity </span></h2>
                        <div className="vr_updateActivity_line2"></div>
                    </div>
                    <div className="updateActivityContainer">
                        <form className="updateActivityForm" onSubmit={update} encType="multipart/form-data">
                            <div className="col-1_updateactivity">
                                <input
                                    className="in1_updateactivity"
                                    type="text"
                                    placeholder="Name"
                                    required
                                    value={name}
                                    onChange={(e) => setName(e.target.value)}
                                />
                                <input
                                    className="in1_updateactivity"
                                    type="text"
                                    placeholder="Type"
                                    required
                                    value={type}
                                    onChange={(e) => setType(e.target.value)}
                                />
                                <input
                                    className="in1_updateactivity"
                                    type="text"
                                    placeholder="Description"
                                    required
                                    value={description}
                                    onChange={(e) => setDescription(e.target.value)}
                                />
                                <div id="updateActivityImage">
                                    <img src={activityPreview} alt="Activity Preview" />
                                    <input
                                        type="file"
                                        name="avatar"
                                        accept="image/*"
                                        onChange={activityDataChange}
                                    />
                                </div>
                                <button type="submit" className="signup-btn">Update Activity</button>
                            </div>
                        </form>
                    </div>
                </Fragment>
            )}
        </Fragment>
    );
};

export default UpdateActivity;
