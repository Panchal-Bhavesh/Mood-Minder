import React, { Fragment, useEffect } from "react";
import MetaData from "../../Layout/MetaData";
import Loader from "../../Layout/Loader/Loader";
import { useSelector, useDispatch } from "react-redux";
import Sidebar from "../Sidebar";
import { useAlert } from "react-alert";
import { clearErrors, allFeedbackaction } from "../../../actions/userAction";
import { DataGrid } from "@material-ui/data-grid";
import "./FeedbackAll.css";
import { format } from 'date-fns';

const FeedbackAll = () => {
    const dispatch = useDispatch();
    const alert = useAlert();

    const { loading, error, feedbacks } = useSelector((state) => state.allFeedback)

    const formatDate = (dateString) => {
        return dateString ? format(new Date(dateString), 'MMMM d, yyyy') : 'No date of birth available'; // Customize format
    };

    useEffect(() => {
        if (error) {
            alert.error(error);
            dispatch(clearErrors());
        }
        dispatch(allFeedbackaction());
    }, [dispatch, alert, error]);

    const columns = [
        // { field: "id", headerName: "Activity ID", minWidth: 150, flex: 1 },
        { field: "name", headerName: "Name", minWidth: 150, flex: 1 },
        { field: "rating", headerName: "Rating", minWidth: 150, flex: 1 },
        { field: "comment", headerName: "Comment", minWidth: 200, flex: 1 },
        { field: "createdAt", headerName: "Given On", minWidth: 150, flex: 1 },
    ];

    const rows = [];

    feedbacks &&
        feedbacks.forEach((item) => {
            rows.push({
                id: item._id,
                name: item.name,
                rating: item.rating,
                comment: item.comment,
                createdAt: formatDate(item.createdAt),
            });
        });

    return (
        <Fragment>
            <MetaData title="Feedbacks" />
            {loading ? (
                <Loader />
            ) : (
                <Fragment>
                    <Sidebar />
                    <div id="usercontent">
                        <div className="viewfeedbackheader">
                            <div className="vr_viewfeedback_line1"></div>
                            <h2 className='viewfeedbackh'><span>View</span> <span className="viewfeedback-text">Feedback</span></h2>
                            <div className="vr_viewfeedback_line2"></div>
                        </div>
                        <DataGrid
                            rows={rows}
                            columns={columns}
                            pageSize={10}
                            disableSelectionOnClick
                            className="FeedbackUserTable"
                            autoHeight
                        />
                    </div>
                </Fragment>
            )}
        </Fragment>
    );
};

export default FeedbackAll;
