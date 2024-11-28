import React, { Fragment, useEffect } from "react";
import MetaData from "../../Layout/MetaData";
import Loader from "../../Layout/Loader/Loader";
import { useSelector, useDispatch } from "react-redux";
import Sidebar from "../Sidebar";
import "./ViewUser.css";
import account from '../../../images/PROFILE.png';
import { format } from 'date-fns';
import { useAlert } from "react-alert";
import { userDetailsAction, clearErrors } from "../../../actions/userAction";

const ViewUser = ({ history,match }) => {

    const { user, loading, error } = useSelector((state) => state.userDetail);

    const dispatch = useDispatch();

    const alert = useAlert();
    useEffect(() => {

        if (error) {
            alert.error(error);
            dispatch(clearErrors());
        }

        dispatch(userDetailsAction(match.params.id));
    }, [dispatch, error,match.params.id,alert]);

    const formatDate = (dateString) => {
        return dateString ? format(new Date(dateString), 'MMMM d, yyyy') : 'No date of birth available'; // Customize format
    };

    return (
        <Fragment>
            <MetaData title="User Details" />
            {loading ? (
                <Loader />
            ) : (
                <Fragment>
                    <Sidebar />
                    <div className="viewuserheader">
                        <div className="vr_viewuser_line1"></div>
                        <h2 className='viewuserh'><span>View</span><span className="viewuser-text">User</span><span className="viewuser-text1">Details</span></h2>
                        <div className="vr_viewuser_line2"></div>
                    </div>

                    <div className="header userdetails_main_wrapper">
                        <div className="container_userdetails">
                            <div className="col-1_userdetails">
                                {user.avatar?.url && <img src={user.avatar.url || account} alt={user.name || 'Profile'} />}
                            </div>
                            <div className="row_userdetails">
                                <div className="col-2_userdetails">
                                    <h4>Username</h4><input type='text' className='in1_userdetails' value={user?.name || ''} readOnly />
                                    <h4>Email Id</h4>
                                    <input type='text' className='in1_userdetails' value={user?.email || ''} readOnly />
                                    <h4>Phone No</h4>
                                    <input type='text' className='in1_userdetails' value={user?.phone || ''} readOnly />
                                    <h4>Gender</h4>
                                    <input type='text' className='in1_userdetails' value={user?.gender || ''} readOnly />
                                    <h4>DOB</h4>
                                    <input type='text' className='in1_userdetails' value={formatDate(user?.dob) || ''} readOnly />
                                    <h4>Artist</h4>
                                    <input type='text' className='in1_userdetails' value={user?.artist || ''} readOnly />
                                    <h4>Music</h4>
                                    <input type='text' className='in1_userdetails' value={user?.music || ''} readOnly />
                                    <h4>Food</h4>
                                    <input type='text' className='in1_userdetails' value={user?.food || ''} readOnly />
                                    <h4>Activity</h4>
                                    <input type='text' className='in1_userdetails' value={user?.activity || ''} readOnly />
                                </div>
                            </div>
                        </div>
                    </div>
                </Fragment>
            )}
        </Fragment>
    );
};

export default ViewUser;
