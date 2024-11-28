import React, { Fragment, useEffect } from "react";
import MetaData from "../../Layout/MetaData";
import Loader from "../../Layout/Loader/Loader";
import { useSelector, useDispatch } from "react-redux";
import Sidebar from "../Sidebar";
import { useAlert } from "react-alert";
import { clearErrors, activityDetailsAction } from "../../../actions/activityAction";
import "./ViewActivity.css";
import ActivityImg from "../../../images/activity-g.png";


const ViewActivity = ({ match }) => {

    const dispatch = useDispatch();
    const alert = useAlert();

    const { error, loading, activity } = useSelector((state) => state.activityDetails);

    useEffect(() => {

        if (error) {
            alert.error(error);
            dispatch(clearErrors());
        }

        dispatch(activityDetailsAction(match.params.id));

    }, [dispatch, alert, error, match.params.id]);

    return (
        <Fragment>
            <MetaData title="Activity" />
            {loading ? (
                <Loader />
            ) : (
                <Fragment>
                    <Sidebar />
                    <div className="viewActivityheader">
                        <div className="vr_viewActivity_line1"></div>
                        <h2 className='viewActivityh'><span>Activity</span> <span className="viewActivity-text">Details</span></h2>
                        <div className="vr_viewActivity_line2"></div>
                    </div>

                    <div className="container_viewActivity">
                        <div className="row_viewActivity">
                            <div className="col-1_viewActivity">
                                {activity.image && activity.image[0] && (
                                    <img
                                        src={activity?.image[0]?.url || ActivityImg}
                                        alt={activity?.name || 'Activity'}
                                    />
                                )}

                                {/* {activity.image?.url && <img src={activity.image.url || sign} alt={activity.name || 'Activity'} />} */}
                            </div>
                            <div className="vr_viewActivity"></div>
                            <div className="col-2_viewActivity">
                                <p><h3>Name:</h3> {activity.name} {activity.Activity_Name}</p>
                                <p><h3>Type:</h3> {activity.type} {activity.Activity_Type}</p>
                                <p><h3>Description:</h3> {activity.description} {activity.Activity_Description}</p>
                            </div>
                        </div>
                    </div >

                </Fragment>
            )}
        </Fragment>
    );
};

export default ViewActivity;
