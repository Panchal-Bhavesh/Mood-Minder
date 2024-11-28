import React, { Fragment, useEffect } from 'react';
import './Account.css';
import accountimg from '../../images/PROFILE.png';
import MetaData from '../Layout/MetaData';
import { useDispatch, useSelector } from 'react-redux';
import Loader from '../Layout/Loader/Loader';
import { useAlert } from 'react-alert';
import { logoutAction } from '../../actions/userAction';
import { useHistory } from 'react-router-dom/cjs/react-router-dom.min';
import { format } from 'date-fns';

const Account = () => {
    const dispatch = useDispatch();
    const alert = useAlert();
    const history = useHistory();

    const { user, loading, isAuthenticated } = useSelector((state) => state.user);

    useEffect(() => {
        if (isAuthenticated === false) {
            history.push('/login');
        }
    }, [dispatch, isAuthenticated, history]);

    function logout() {
        dispatch(logoutAction());
        alert.success('Logout Successfully');
    }

    const formatDate = (dateString) => {
        return dateString ? format(new Date(dateString), 'MMMM d, yyyy') : 'No date of birth available'; // Customize format
    };

   
    return (
        <Fragment>
            {loading ? (
                <Loader />
            ) : (
                <><MetaData title={`My Profile`} />
                    <div className="profileheader">
                        <div className="vr_profile_line1"></div>
                        <h2 className='profileh'><span >User</span> <span className="profile-text">Profile</span></h2>
                        <div className="vr_profile_line2"></div>
                    </div>

                    <div className="header profile_main_wrapper">
                        <div className="container_profile">
                            <div className="col-1_profile">
                                {user.avatar?.url && <img src={user.avatar.url || accountimg} alt={user.name || 'Profile'} />}
                            </div>
                            <div className="row_profile">
                                <div className="col-2_profile">
                                    <h4>Username</h4><input type='text' className='in1_profile' value={user?.name || ''} readOnly />
                                    <h4>Email Id</h4>
                                    <input type='text' className='in1_profile' value={user?.email || ''} readOnly />
                                    <h4>Phone No</h4>
                                    <input type='text' className='in1_profile' value={user?.phone || ''} readOnly />
                                    <h4>Gender</h4>
                                    <input type='text' className='in1_profile' value={user?.gender || ''} readOnly />
                                    <h4>DOB</h4>
                                    <input type='text' className='in1_profile' value={formatDate(user?.dob) || ''} readOnly />
                                </div>
                                
                                <div className="buttons1_profile">
                                    <button type="submit" className="p-btn1_profile" onClick={logout}>
                                        Log out
                                    </button>
                                    <button type="submit" className="p-btn1_profile" onClick={() => history.push('/changepassword')}>
                                        Change Password
                                    </button>
                                    <button type="submit" className="p-btn1_profile" onClick={() => history.push('/updateprofile')}>
                                        Update Profile
                                    </button>
                                </div>
                            </div>
                        </div>
                    </div></>
            )}
        </Fragment>
    );
};

export default Account;
