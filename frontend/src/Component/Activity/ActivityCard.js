import React from "react";
import { Link } from "react-router-dom";
import './ActivityCard.css';

const ActivityCard = ({ activity }) => {
    return (
        <Link className="productCard" to={{
            pathname: `/act/${activity.Activity_Name}`,
            state: { activity }
        }} >
            <img src={activity.Links} alt={activity.Activity_Name} height={200} />
            <p>{activity.Activity_Name}</p>
            <p>{activity.name}</p>
            <p>{activity.Activity_Description}</p>
            <p>{activity.description}</p>
            <p>{activity.Activity_Type}</p>
            <p>{activity.type}</p>
        </Link>
    )
}

export default ActivityCard; 