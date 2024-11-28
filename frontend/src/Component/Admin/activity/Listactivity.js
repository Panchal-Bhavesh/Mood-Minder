import React, { Fragment, useEffect } from "react";
import MetaData from "../../Layout/MetaData";
import Loader from "../../Layout/Loader/Loader";
import { useSelector, useDispatch } from "react-redux";
import Sidebar from "../Sidebar";
import { useAlert } from "react-alert";
import { clearErrors, listActivityAction, deleteActivityAction } from "../../../actions/activityAction";
import { DataGrid } from "@material-ui/data-grid";
import "./Listactivity.css";
import { DELETE_ACTIVITY_SUCCESS } from "../../../constants/activityConstants";
import Edit from "@material-ui/icons/Edit";
import Delete from "@material-ui/icons/Delete";
import View from "@material-ui/icons/Visibility";
import { Button } from "@material-ui/core";

const Listactivity = ({ history }) => {
    const dispatch = useDispatch();
    const alert = useAlert();

    const { activities, error, loading } = useSelector((state) => state.activities);
    const { isDeleted, error: deleteError } = useSelector((state) => state.activity);

    const handleEditActivity = (id) => {
        history.push(`/activity/edit/${id}`);
    };

    const handleViewActivity = (id) => {
        history.push(`/activity/view/${id}`);
    };

    const handleDeleteActivity = (id) => {
        dispatch(deleteActivityAction(id));
    };


    useEffect(() => {
        if (error) {
            alert.error(error);
            dispatch(clearErrors());
        }

        if (deleteError) {
            alert.error(deleteError);
            dispatch(clearErrors());
        }

        if (isDeleted) {
            alert.success("Activity deleted successfully");
            dispatch({ type: DELETE_ACTIVITY_SUCCESS });
        }

        dispatch(listActivityAction());
    }, [dispatch, alert, error, deleteError, isDeleted]);

    const columns = [
        // { field: "id", headerName: "Activity ID", minWidth: 150, flex: 1 },
        { field: "name", headerName: "Name", minWidth: 150, flex: 1 },
        { field: "type", headerName: "Type", minWidth: 150, flex: 1 },
        { field: "description", headerName: "Description", minWidth: 200, flex: 1 },
        {
            field: "Actions",
            headerName: "Action",
            minWidth: 100,
            type: "number",
            sortable: false,
            flex: 1,
            renderCell: (params) => {
                return (
                    <Fragment>
                        <Button
                            onClick={() =>
                                handleEditActivity(params.getValue(params.id, "id"))
                            }
                            className="btneditlistact"
                        >
                            <Edit />
                        </Button >
                        <Button onClick={() => handleViewActivity(params.getValue(params.id, "id"))}
                            className="btnviewlistact">
                            <View />
                        </Button>
                        <Button
                            onClick={() =>
                                handleDeleteActivity(params.getValue(params.id, "id"))
                            }
                            className="btnlistact"
                        >
                            <Delete />
                        </Button>
                    </Fragment>
                );
            },
        },
    ];

    const rows = [];

    activities &&
        activities.forEach((item) => {
            rows.push({
                id: item._id,
                name: item.name ||item.Activity_Name ,
                type: item.type || item.Activity_Type,
                description: item.description || item.Activity_Description,
            });
        });

        
    return (
        <Fragment>
            <MetaData title="Activity" />
            {loading ? (
                <Loader />
            ) : (
                <Fragment>
                    <Sidebar />
                    <div className="listactivitycontainer">
                        <div className="listactivityheader">
                            <div className="vr_listactivity_line1"></div>
                            <h2 className='listactivityh'><span>List</span> <span className="listactivity-text">Activity</span></h2>
                            <div className="vr_listactivity_line2"></div>
                        </div>
                        <div>
                            <DataGrid
                                rows={rows}
                                columns={columns}
                                className="listactivitydatatable"
                                pageSize={10}
                                disableSelectionOnClick
                                autoHeight
                                disableColumnFilter
                                disableColumnMenu
                                // disableColumnSelector
                                // checkboxSelection
                                // disableExtendRowFullWidth
                                //hideFooter
                                disableDensitySelector
                            />
                        </div>
                    </div>
                </Fragment>
            )}
        </Fragment>
    );
};

export default Listactivity;
