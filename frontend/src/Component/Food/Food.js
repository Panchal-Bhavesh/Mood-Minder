import React, { Fragment, useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { getFoodAction, getFoodRecommendations } from '../../actions/reccoAction';
import MetaData from '../Layout/MetaData';
import { useAlert } from 'react-alert';
import FoodCard from './FoodCard';
import './FoodCard.css'
import ReccoLoader from '../Layout/Loader/ReccoLoader';
const Food = () => {
    const dispatch = useDispatch();
    const alert = useAlert();
    // food
    const { recommendations, loading, error } = useSelector(state => state.reccoFood); 
    const { food, error: FoodError} = useSelector(state => state.food);
      
    useEffect(() => {
  
        if(error){
            alert.error(error);
        }

        if(FoodError){
            alert.error(FoodError)
        }  

        dispatch(getFoodRecommendations("Both", "Main Course"));   
        dispatch(getFoodAction())
    }, [dispatch, alert, error,FoodError]);
  

    return (
        <Fragment>
            {loading ? <ReccoLoader /> : (
                <div>
                    <MetaData title="Food Recommendations" />
                    <h2>Food Recommendations</h2>
                    <div className='container' id='container'>
                        {Array.isArray(recommendations) && recommendations.length > 0 ? (
                            recommendations.map((item, index) => (
                                <FoodCard key={index} food={item} />
                                
                            ))
                        ) : (
                            <p>No recommendations available.</p>
                        )}
                    </div>
                    <h2>Food</h2>
                    <div className='container' id='container'>
                        {Array.isArray(food) && food.length > 0 ? (
                            food.map((item, index) => (
                                <FoodCard key={index} food={item} />
                                
                            ))
                        ) : (
                            <p>No Food available.</p>
                        )}
                    </div>
                </div>
            )}
        </Fragment>
    );
};

export default Food;
