import React, { Fragment, useEffect } from "react";
import MetaData from "../../Layout/MetaData";
import Loader from "../../Layout/Loader/Loader";
import { useSelector, useDispatch } from "react-redux";
import Sidebar from "../Sidebar";
import { useAlert } from "react-alert";
import { clearErrors, listUsersAction, deleteUserAction } from "../../../actions/userAction";
import { DELETE_USER_RESET } from "../../../constants/userConstants";
import { DataGrid } from "@material-ui/data-grid";
import "./UserData.css";
import { Button } from "@material-ui/core";
import Edit from "@material-ui/icons/Edit";
import Delete from "@material-ui/icons/Delete";
import View from "@material-ui/icons/Visibility";
import { format } from 'date-fns';

const formatDate = (dateString) => {
    return dateString ? format(new Date(dateString), 'MMMM d, yyyy') : 'Not available'; // Customize format
};

const UserData = ({ history }) => {
    const dispatch = useDispatch();
    const alert = useAlert();

    const { users, error, loading } = useSelector((state) => state.users);

    const { error: deleteError, isDeleted } = useSelector((state) => state.profile);

    useEffect(() => {
        if (error) {
            alert.error(error);
            dispatch(clearErrors());
        }
        dispatch(listUsersAction());

        if (deleteError) {
            alert.error(deleteError);
            dispatch(clearErrors());
        }

        if (isDeleted) {
            // alert.success("User deleted successfully");
            history.push("/admin/user");
            dispatch({ type: DELETE_USER_RESET });
        }
    }, [dispatch, alert, error, deleteError, history, isDeleted]);

    const handleEdit = (id) => {
        history.push(`/admin/user/${id}`);
    };

    const handleView = (id) => {
        history.push(`/view/${id}`);
    };

    const handleDelete = (id) => {
        dispatch(deleteUserAction(id));
    };

    const columns = [
        { field: "name", headerName: "Name", minWidth: 70, flex: 0.6 },
        { field: "gender", headerName: "Gender", minWidth: 20, flex: 0.7 },
        { field: "email", headerName: "Email", minWidth: 200, flex: 1 },
        // { field: "phone", headerName: "Phone", minWidth: 50, flex: 0.7 },
        {
            field: "dob",
            headerName: "Date of Birth",
            minWidth: 50,
            flex: 0.8,
            renderCell: (params) => formatDate(params.value),
        },
        { field: "role", headerName: "Role", minWidth: 60, flex: 0.7 },
        {
            field: "Actions",
            headerName: "Action",
            minWidth: 125,
            type: "number",
            sortable: false,
            flex: 1,
            renderCell: (params) => {
                return (
                    <Fragment>
                        <Button
                            onClick={() =>
                                handleView(params.getValue(params.id, "id"))
                            }
                            className="EditButton"
                        >
                            <View />
                        </Button >
                        <Button
                            onClick={() =>
                                handleEdit(params.getValue(params.id, "id"))
                            }
                            className="EditButton"
                        >
                            <Edit />
                        </Button >
                        <Button
                            onClick={() =>
                                handleDelete(params.getValue(params.id, "id"))
                                // alert.success("User deleted successfully");

                            }
                            className="DeleteButton"
                        >
                            <Delete />
                        </Button>
                    </Fragment>
                );
            },

        },
    ];

    const rows = [];

    users && users.forEach((item) => {
        rows.push({
            id: item._id,
            name: item.name,
            gender: item.gender,
            email: item.email,
            phone: item.phone,
            dob: item.dob,
            role: item.role,
        });
    });

    return (
        <Fragment>
            <MetaData title="Users List" />
            {loading ? (
                <Loader />
            ) : (
                <Fragment>
                    <Sidebar />
                    <div id="usercontent">
                        <div className="userdataheader">
                            <div className="vr_userdata_line1"></div>
                            <h2 className='userdatah'><span>List</span><span className="userdata-text">User</span><span className="userdata-text1">Data</span></h2>
                            <div className="vr_userdata_line2"></div>
                        </div>
                        <DataGrid
                            rows={rows}
                            columns={columns}
                            pageSize={10}
                            disableSelectionOnClick
                            className="UserTable"
                            autoHeight
                        />
                    </div>
                </Fragment>
            )}
        </Fragment>
    );
};

export default UserData;
