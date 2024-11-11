import React, { Fragment, useEffect, useState } from "react";
import MetaData from "../Layout/MetaData";
import updprofile from "../../images/updprofile.png";
import "./UpdateProfile.css";
import { useDispatch, useSelector } from "react-redux";
import { updateProfileAction, clearErrors } from "../../actions/userAction";
import { UPDATE_PROFILE_RESET } from "../../constants/userConstants";
import { useAlert } from "react-alert";

const UpdateProfile = ({ history }) => {

    const dispatch = useDispatch();
    const alert = useAlert();

    const { error, isUpdated } = useSelector((state) => state.profile);
    const { user } = useSelector((state) => state.user);

    const [name, setName] = useState(user?.name || "");
    const [phone, setPhone] = useState(user?.phone || "");
    const [gender, setGender] = useState(user?.gender || "gen");
    const [dob, setDob] = useState(user?.dob || "");
    const [avatar, setAvatar] = useState();
    const [avatarPreview, setAvatarPreview] = useState(user?.avatar?.url || "/Profile.png");

    const updateProfileDataChange = (e) => {
        const reader = new FileReader();

        reader.onload = () => {
            if (reader.readyState === 2) {
                setAvatarPreview(reader.result);
                setAvatar(reader.result);
            }
        };

        reader.readAsDataURL(e.target.files[0]);
    };


    const updateProfileSubmit = (e) => {
        e.preventDefault();


        const myForm = new FormData();

        myForm.set("name", name);
        myForm.set("dob", dob);
        myForm.set("avatar", avatar);
        myForm.set("phone", phone);
        myForm.set("gender", gender);

        dispatch(updateProfileAction(myForm));

    };

    useEffect(() => {
        if (error) {
            alert.error(error);
            dispatch(clearErrors());
        }

        if (isUpdated) {
            alert.success("Profile Updated Successfully");
            history.push("/account");
            dispatch({ type: UPDATE_PROFILE_RESET });
        }

    }, [dispatch, error, alert, user, isUpdated, history]);

    return (
        <Fragment>
            <MetaData title="Update Profile" />
            <div className="uprofileheader">
            <div className="vr_uprofile_line1"></div>
            <h2 className='uprofileh'><span>User Update</span> <span className="uprofile-text">Profile</span></h2>
            <div className="vr_uprofile_line2"></div>
            </div>

            <div className="container_uprofile">
                <div className="row_uprofile">
                    <form className="col-1_uprofile" onSubmit={updateProfileSubmit}>
                        <input
                            className="in1_uprofile"
                            type="text"
                            placeholder="Name"
                            value={name}
                            onChange={(e) => setName(e.target.value)}
                        />
                        <input
                            className="in1_uprofile"
                            type="text"
                            placeholder="Phone"
                            value={phone}
                            onChange={(e) => setPhone(e.target.value)}
                        />
                        <select className="in1_uprofile" name="gender" id="gender" value={gender} onChange={(e) => setGender(e.target.value)}>
                            <option value="gen">Gender</option>
                            <option value="male"> Male </option>
                            <option value="female"> Female </option>
                            <option value="other"> Other </option>
                        </select>
                        <input
                            className="in1_uprofile"
                            type="date"
                            placeholder="Date Of Birth"
                            value={dob}
                            onChange={(e) => setDob(e.target.value)}
                        />


                        <div id="updateProfileImage">
                            <img src={avatarPreview} alt="Avatar Preview" />
                            <input
                                type="file"
                                name="avatar"
                                accept="image/*"
                                onChange={updateProfileDataChange}
                            />
                        </div>
                        <button type="submit" value="Submit" className="save-changes-btn">Update Profile</button>

                    </form>
                    <div className="vr_uprofile"></div>
                    <div className="col-2_uprofile">
                        <img src={updprofile} alt="updateprofile" />
                    </div>
                </div>
            </div>
        </Fragment >
    )
}

export default UpdateProfile;