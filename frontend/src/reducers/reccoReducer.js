// src/reducers/socketReducer.js
import { GET_FOOD_RECOMMENDATIONS_FAILURE, GET_FOOD_RECOMMENDATIONS_SUCCESS, GET_MUSIC_FAIL, GET_MUSIC_RECOMMENDATIONS, GET_MUSIC_RECOMMENDATIONS_FAILURE, GET_MUSIC_RECOMMENDATIONS_SUCCESS, GET_MUSIC_REQUEST, GET_MUSIC_SUCCESS, SOCKET_CONNECT, SOCKET_DISCONNECT } from "../constants/reccoConstants";
import { GET_RECOMMENDATIONS, GET_RECOMMENDATIONS_SUCCESS, GET_RECOMMENDATIONS_FAILURE, GET_FOOD_RECOMMENDATIONS } from '../constants/reccoConstants';
const initialState = {
    loading: false,
    recommendations: [], // Ensure this is an array
    error: null
};


export const reccoActivityReducer = (state = initialState, action) => {
    switch (action.type) {
        case GET_RECOMMENDATIONS:
            return { ...state, loading: true, error: null };
        case GET_RECOMMENDATIONS_SUCCESS:
            return { ...state, loading: false, recommendations: action.payload };
        case GET_RECOMMENDATIONS_FAILURE:
            return { ...state, loading: false, error: action.payload };
        default:
            return state;
    }
};

export const reccoFoodReducer = (state = initialState, action) => {
    switch (action.type) {
        case GET_FOOD_RECOMMENDATIONS:
            return { ...state, loading: true, error: null };
        case GET_FOOD_RECOMMENDATIONS_SUCCESS:
            return { ...state, loading: false, recommendations: action.payload };
        case GET_FOOD_RECOMMENDATIONS_FAILURE:
            return { ...state, loading: false, error: action.payload };
        default:
            return state;
    }
};

export const reccoMusicReducer = (state = initialState, action) => {
    switch (action.type) {
        case GET_MUSIC_RECOMMENDATIONS:
            return { ...state, loading: true, error: null };
        case GET_MUSIC_RECOMMENDATIONS_SUCCESS:
            return { ...state, loading: false, recommendations: action.payload };
        case GET_MUSIC_RECOMMENDATIONS_FAILURE:
            return { ...state, loading: false, error: action.payload };
        default:
            return state;
    }
};


export const MusicReducer = (state = initialState, action) => {
    switch (action.type) {
        case GET_MUSIC_REQUEST:
            return { ...state, loading: true, error: null };
        case GET_MUSIC_SUCCESS:
            return { ...state, loading: false, music: action.payload };
        case GET_MUSIC_FAIL:
            return { ...state, loading: false, error: action.payload };
        default:
            return state;
    }
};

export const FoodReducer = (state = initialState, action) => {
    switch (action.type) {
        case GET_MUSIC_REQUEST:
            return { ...state, loading: true, error: null };
        case GET_MUSIC_SUCCESS:
            return { ...state, loading: false, food: action.payload };
        case GET_MUSIC_FAIL:
            return { ...state, loading: false, error: action.payload };
        default:
            return state;
    }
};

export const ActivityReducer = (state = initialState, action) => {
    switch (action.type) {
        case GET_MUSIC_REQUEST:
            return { ...state, loading: true, error: null };
        case GET_MUSIC_SUCCESS:
            return { ...state, loading: false, activity: action.payload };
        case GET_MUSIC_FAIL:
            return { ...state, loading: false, error: action.payload };
        default:
            return state;
    }
};
export const socketReducer = (state = initialState, action) => {
    switch (action.type) {
        case SOCKET_CONNECT:
            return {
                ...state,
                connected: true,
            };
        case SOCKET_DISCONNECT:
            return {
                ...state,
                connected: false,
            };
        default:
            return state;
    }
};
