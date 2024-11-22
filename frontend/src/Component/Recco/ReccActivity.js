import React, { Fragment, useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { getRecommendations } from '../../actions/reccoAction';
import Loader from '../Layout/Loader/Loader';
import MetaData from '../Layout/MetaData';
  
const ReccActivity = () => {
    const dispatch = useDispatch();
    const { recommendations, loading, error } = useSelector(state => state.reccoActivity); 
    useEffect(() => {
        dispatch(getRecommendations('indoor', 'Rainy')); // Example mood and weather
        
    }, [dispatch]);

    if (error) return <p>Error: {error.message}</p>;

    return (  
        <Fragment>
            {loading ? <Loader /> : (
                <div>
                    <MetaData title="Activity Recommendations" />
                    <h2>Recommendations</h2>
                    <div>
                        {Array.isArray(recommendations) && recommendations.length > 0 ? (
                            recommendations.map((item, index) => (
                                <div key={index}>
                                    <h3>{item.Activity_Name}</h3>
                                    <p>{item.Activity_Description}</p>
                                </div>
                            ))
                        ) : (
                            <p>No recommendations available.</p>
                        )} 
                    </div>
                </div>
            )}
        </Fragment>
    );
};

export default ReccActivity;