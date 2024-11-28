import React, { Fragment, useState } from "react";
import SpeedDial from '@material-ui/lab/SpeedDial';
import SpeedDialAction from '@material-ui/lab/SpeedDialAction';
import PersonIcon from '@material-ui/icons/Person';
import ExitToAppIcon from '@material-ui/icons/ExitToApp';
import PasswordIcon from '@material-ui/icons/LockOpen';
import DashboardIcon from '@material-ui/icons/Dashboard';
import QuestionIcon from '@material-ui/icons/QuestionAnswer';
import { useDispatch } from "react-redux";
import { useAlert } from "react-alert";
import { logoutAction } from "../../actions/userAction";
import { useHistory } from "react-router-dom";
import "./UserOptions.css";
import accountimg from '../../images/PROFILE.png';

const UserOptions = ({ user }) => {
    const dispatch = useDispatch();
    const alert = useAlert();
    const history = useHistory();

    const [open, setOpen] = useState(false);

    const options = [
        { icon: <PersonIcon />, name: "Profile", func: account },
        { icon: <QuestionIcon/>, name: "Question", func: question},
        { icon: <PasswordIcon />, name: "Change Password", func: changePassword },
        { icon: <ExitToAppIcon />, name: "Logout", func: logout },
        
    ];

    if (user?.role === "admin") {
        options.unshift({ icon: <DashboardIcon />, name: "Dashboard", func: dashboard });
    }

    function dashboard() {
        history.push("/admin/dashboard");
    }

    function account() {
        history.push("/account");
    }

    function question() {
        history.push("/q1");
    }

    function changePassword() {
        history.push("/changepassword");
    }

    function logout() {
        dispatch(logoutAction());
        alert.success("Logout Successfully");
        history.push("/login");
    }

    return (
        <Fragment>
            <SpeedDial
                ariaLabel="SpeedDial tooltip example"
                onClose={() => setOpen(false)}
                onOpen={() => setOpen(true)}
                open={open}
                direction="down"
                className="speedDialClass"
                style={{ zIndex: "11" }}
                icon={
                    <img
                        className="speedDialIconClass"
                        src={user?.avatar?.url || accountimg} // Use optional chaining and default value
                        alt={user?.name || 'User'} // Fallback alt text
                    />
                }
            >
                {options.map((item) => (
                    <SpeedDialAction
                        key={item.name}
                        icon={item.icon}
                        tooltipTitle={item.name}
                        onClick={item.func}
                    />
                ))}
            </SpeedDial>
        </Fragment>
    );
}

export default UserOptions;