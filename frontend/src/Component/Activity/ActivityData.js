import React from "react";
import { useLocation } from "react-router-dom";
import './ActivityData.css';

const ActivityData = () => {
    const location = useLocation();

    if (!location.state || !location.state.activity) {
        return <div>Error: No activity data available.</div>;
    }

    const { activity } = location.state;

    return (
        <div className="activity-details">
            <h1>{activity.Activity_Name}</h1>
            <img src={activity.Links} alt={activity.Activity_Name} height={300} />
            <div>
                <p><b>Description:</b> {activity.Activity_Description}</p>
                <p><b>Type:</b> {activity.Activity_Type}</p>
            </div>
            
            <a
                href={`https://www.google.com/search?q=${encodeURIComponent('how to do ' + activity.Activity_Name + ' activity it is an ' + activity.Activity_Type + ' activity')}`}
                target="_blank"
                rel="noopener noreferrer"
            >
                <button>Click to find activity</button>


            </a>
        </div>
    );
};

export default ActivityData;