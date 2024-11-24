// src/actions/socketActions.js
import {SEND_RECCOMMENDATIONS_SUCCESS,SEND_RECCOMMENDATIONS_REQUEST,SEND_RECCOMMENDATIONS_FAIL, GET_MUSIC_FAIL,GET_MUSIC_REQUEST,GET_MUSIC_SUCCESS,GET_MUSIC_RECOMMENDATIONS, GET_MUSIC_RECOMMENDATIONS_FAILURE, GET_MUSIC_RECOMMENDATIONS_SUCCESS, SOCKET_CONNECT, SOCKET_DISCONNECT } from "../constants/reccoConstants";
import axios from "axios";

import { GET_RECOMMENDATIONS, GET_RECOMMENDATIONS_SUCCESS, GET_RECOMMENDATIONS_FAILURE, GET_FOOD_RECOMMENDATIONS, GET_FOOD_RECOMMENDATIONS_SUCCESS, GET_FOOD_RECOMMENDATIONS_FAILURE } from '../constants/reccoConstants';
export const getRecommendations = (activity, weather) => {
    return async (dispatch) => {
        dispatch({ type: GET_RECOMMENDATIONS });
  
        try {
            const response = await fetch('/api/v1/recco', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json'
                },
                body: JSON.stringify({ activity, weather })
            });
            const data = await response.json();
            console.log('Data received:', data); // Log the data
            dispatch({ type: GET_RECOMMENDATIONS_SUCCESS, payload: data.recommendations });
        } catch (error) {
            console.error('Fetch error:', error);
            dispatch({ type: GET_RECOMMENDATIONS_FAILURE, payload: error });
        }
    };
};

export const getFoodRecommendations = (diet, course, weather) => {
    return async (dispatch) => {
        dispatch({ type: GET_FOOD_RECOMMENDATIONS });

        try {
            const response = await fetch('/api/v1/foodrecco', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json'
                },
                body: JSON.stringify({ diet, course, weather })
            });
            const data = await response.json();
            console.log('Data received:', data);
            dispatch({ type: GET_FOOD_RECOMMENDATIONS_SUCCESS, payload: data.recommendations });
        } catch (error) {
            console.error('Fetch error:', error);
            dispatch({ type: GET_FOOD_RECOMMENDATIONS_FAILURE, payload: error });
        }
    };
};

export const getSongRecommendations = (music, artist, weather) => {
    return async (dispatch) => {
        dispatch({ type: GET_MUSIC_RECOMMENDATIONS });

        try {
            const response = await fetch('/api/v1/musicrecco', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json'
                },
                body: JSON.stringify({ music, artist, weather })
            });
            const data = await response.json();
            console.log('Data received:', data);
            dispatch({ type: GET_MUSIC_RECOMMENDATIONS_SUCCESS, payload: data.recommendations });
        } catch (error) {
            console.error('Fetch error:', error);
            dispatch({ type: GET_MUSIC_RECOMMENDATIONS_FAILURE, payload: error });
        }
    };
};

export const getMusicAction = () => {
    return async (dispatch) => {
        try {
            dispatch({ type: GET_MUSIC_REQUEST });
            const { data } = await axios.get(`/api/v1/music`);
            dispatch({ type: GET_MUSIC_SUCCESS, payload: data });
        }
        catch(error){
            console.error(error)
            dispatch({type: GET_MUSIC_FAIL,payload:error})
        }
    }
}
export const getFoodAction = () => {
    return async (dispatch) => {
        try {
            dispatch({ type: GET_MUSIC_REQUEST });
            const { data } = await axios.get(`/api/v1/food`);
            dispatch({ type: GET_MUSIC_SUCCESS, payload: data });
        }
        catch(error){
            console.error(error)
            dispatch({type: GET_MUSIC_FAIL,payload:error})
        }
    }
}

export const activityFuncAction = () => {
    return async (dispatch) => {
        try {
            dispatch({ type: GET_MUSIC_REQUEST });
            const { data } = await axios.get(`/api/v1/activityfunc`);
            dispatch({ type: GET_MUSIC_SUCCESS, payload: data });
        }
        catch(error){
            console.error(error)
            dispatch({type: GET_MUSIC_FAIL,payload:error})
        }
    }
}

const calculateMatrix = (recommendedItems, relevantItems) => {
    const tp = recommendedItems.filter((item) => relevantItems.includes(item)).length;
    const fp = recommendedItems.length - tp;
    const fn = relevantItems.length - tp;
  
    return { tp, fp, fn };
  };
  
export const setReccommendations = (reccommendations,music) => async (dispatch) => {
    try {
        dispatch({ type: SEND_RECCOMMENDATIONS_REQUEST });

        const { tp, fp, fn } = calculateMatrix(reccommendations, music);

        console.log(tp,fp,fn,reccommendations);

        const config = { headers: { "Content-Type": "application/json" } };
        const { data } = await axios.post(
            `/api/v1/send/recommendations`,
            {tp,fp,fn,reccommendations},
            config
        );

        console.log(data);
        dispatch({ type: SEND_RECCOMMENDATIONS_SUCCESS, payload: data.response });
    } catch (error) {
        dispatch({
            type: SEND_RECCOMMENDATIONS_FAIL,
            payload: error.response.data.message,
        });
    }    
}

export const socketConnect = () => {
    return {
        type: SOCKET_CONNECT,
    };
};

export const socketDisconnect = () => {
    return {
        type: SOCKET_DISCONNECT,
    };
};
