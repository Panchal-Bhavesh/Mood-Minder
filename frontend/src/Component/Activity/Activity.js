import React, { Fragment, useEffect } from "react";
import MetaData from "../Layout/MetaData";
import { useDispatch, useSelector } from "react-redux";
import { useAlert } from "react-alert";
import { clearErrors, listActivityAction } from "../../actions/activityAction";
import { getRecommendations, getActivityAction } from '../../actions/reccoAction';
import "./ActivityCard.css"
import ActivityCard from './ActivityCard';
import ReccoLoader from "../Layout/Loader/ReccoLoader";

const Activity = () => {
    const dispatch = useDispatch();
    const alert = useAlert();

    const { recommendations, loading, error: reccoError } = useSelector(state => state.reccoActivity);
    const { activity, error: activityError } = useSelector((state) => state.activityData);
    const { activities, error } = useSelector((state) => state.activities);

    useEffect(() => {
        dispatch(listActivityAction());
        dispatch(getRecommendations('Calm', 'Rainy')); // Example mood and weather
        // dispatch(getActivityAction());

        if (error) {
            alert.error(error.message || "Something went wrong!");
            dispatch(clearErrors());
        }

        if (activityError) {
            alert.error(activityError.message || "Something went wrong with activity data!");
            dispatch(clearErrors());
        }

        if (reccoError) {
            alert.error(reccoError.message || "Something went wrong with recommendations!");
            dispatch(clearErrors());
        }
    }, [dispatch, alert, error, reccoError, activityError]);

    return (
        <Fragment>
            {loading ? (
                <ReccoLoader />
            ) : (
                <div>
                    <MetaData title={"Activity"} />
                    <h2>Activity Recommendations</h2>
                    <div className='container' id='container'>
                        {Array.isArray(recommendations) && recommendations.length > 0 ? (
                            recommendations.map((item, index) => (
                                <ActivityCard key={index} activity={item} />

                            ))
                        ) : (
                            <p>No recommendations available.</p>
                        )}
                    </div>
                    <h2>Activity</h2>
                    {/* <div className='container' id='container'>
                {Array.isArray(activity) && activity.length > 0 ? (
                    activity.map((item, index) => (
                        <ActivityCard key={index} activity={item} />

                    ))
                ) : (
                    <p>No Activity available.</p>
                )}
            </div> */}
                    <div className="container" id="container">
                        {activities && activities.map((item, index) => (
                            <ActivityCard key={index} activity={item} />
                        ))}
                    </div>
                </div>
            )
            }
        </Fragment>

    )
}

export default Activity;
