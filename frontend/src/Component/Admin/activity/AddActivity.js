import React, { Fragment, useEffect, useState } from "react";
import MetaData from "../../Layout/MetaData";
import Loader from "../../Layout/Loader/Loader";
import { useSelector, useDispatch } from "react-redux";
import Sidebar from "../Sidebar";
import { useAlert } from "react-alert";
import "./AddActivity.css";
import { clearErrors, createActivityAction } from "../../../actions/activityAction";

const AddActivity = ({ history }) => {
    const dispatch = useDispatch();
    const alert = useAlert();

    const { error, loading, success } = useSelector((state) => state.newActivity);

    const [name, setName] = useState("");
    const [type, setType] = useState("");
    const [description, setDescription] = useState("");
    const [activity, setActivity] = useState("");
    const [activityPreview, setActivityPreview] = useState("/Profile.png");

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

    const addActivity = (e) => {
        e.preventDefault();

        const myForm = new FormData();

        myForm.set("name", name);
        myForm.set("type", type);
        myForm.set("description", description);
        myForm.set("image", activity);
        myForm.set("whether", whether);

        dispatch(createActivityAction(myForm));

    };

    useEffect(() => {
        if (error) {
            alert.error(error);
            dispatch(clearErrors());
        }

        if (success) {
            alert.success("Activity Added Successfully");
            history.push("/admin/activity");
        }
    }, [dispatch, alert, error, success, history]);

    return (
        <Fragment>
            <MetaData title="Users" />
            {loading ? (
                <Loader />
            ) : (
                <Fragment>
                    <Sidebar />
                    <div className="addActivityheader">
                        <div className="vr_addActivity_line1"></div>
                        <h2 className='addActivityh'><span> Add</span> <span className="addActivity-text">Activity </span></h2>
                        <div className="vr_addActivity_line2"></div>
                    </div>
                    <div className="addActivityContainer">
                        <form className="addActivityForm" onSubmit={addActivity} encType="multipart/form-data">
                            <div className="col-1_addactivity">
                                <input
                                    className="in1_addactivity"
                                    type="text"
                                    placeholder="Name"
                                    required
                                    value={name}
                                    onChange={(e) => setName(e.target.value)}
                                />
                                <input
                                    className="in1_addactivity"
                                    type="text"
                                    placeholder="Type"
                                    required
                                    value={type}
                                    onChange={(e) => setType(e.target.value)}
                                />
                                <input
                                    className="in1_addactivity"
                                    type="text"
                                    placeholder="Description"
                                    required
                                    value={description}
                                    onChange={(e) => setDescription(e.target.value)}
                                />
                                <div id="addActivityImage">
                                    <img src={activityPreview} alt="Activity Preview" />
                                    <input
                                        type="file"
                                        name="avatar"
                                        accept="image/*"
                                        onChange={activityDataChange}
                                    />
                                </div>
                                <button type="submit" className="signup-btn">Add Activity</button>
                            </div>
                        </form>
                    </div>
                </Fragment>
            )}
        </Fragment>
    );
};

export default AddActivity;
