import { NEW_ACTIVITY_FAIL, NEW_ACTIVITY_REQUEST, NEW_ACTIVITY_SUCCESS,UPDATE_ACTIVITY_FAIL, UPDATE_ACTIVITY_REQUEST, UPDATE_ACTIVITY_SUCCESS,DELETE_ACTIVITY_FAIL, DELETE_ACTIVITY_REQUEST, DELETE_ACTIVITY_SUCCESS,ALL_ACTIVITY_FAIL, ALL_ACTIVITY_REQUEST, ALL_ACTIVITY_SUCCESS, CLEAR_ERRORS, ACTIVITY_DETAILS_REQUEST, ACTIVITY_DETAILS_SUCCESS, ACTIVITY_DETAILS_FAIL } from "../constants/activityConstants";
import axios from "axios";

//all activity list
export const listActivityAction = () => async (dispatch) => {
    try {
        dispatch({ type: ALL_ACTIVITY_REQUEST });
        const { data } = await axios.get(`/api/v1/all/activity`);
        dispatch({ type: ALL_ACTIVITY_SUCCESS, payload: data.activities });
    } catch (error) {
        dispatch({ type: ALL_ACTIVITY_FAIL, payload: error.response.data.message });
    }
}

//delete activity
export const deleteActivityAction = (id) => async (dispatch) => {
    try {
        dispatch({ type: DELETE_ACTIVITY_REQUEST });
        const { data } = await axios.delete(`/api/v1/delete/activity/${id}`);
        dispatch({ type: DELETE_ACTIVITY_SUCCESS, payload: data.success });
    } catch (error) {
        dispatch({ type: DELETE_ACTIVITY_FAIL, payload: error.response.data.message });
    }
}

//add activity
export const createActivityAction = (activiyData) => async (dispatch) => {
    try {
        dispatch({  type: NEW_ACTIVITY_REQUEST });

        console.log(activiyData)
        const config = {
            headers: {
                "Content-Type": "multipart/form-data",
            },
        };

        const { data } = await axios.post(`/api/v1/add/activity`, activiyData, config);

        dispatch({ type: NEW_ACTIVITY_SUCCESS, payload: data });

    } catch (error) {
        dispatch({ type: NEW_ACTIVITY_FAIL, payload: error.response.data.message });
    }
}

//update activity
export const updateActivityAction = (id,activityData) => async (dispatch) => {
    try {
    
        dispatch({ type: UPDATE_ACTIVITY_REQUEST });
    
        const config = {
            headers: {
                "Content-Type": "multipart/form-data",
            },
        };

        const { data } = await axios.put(`/api/v1/update/activity/${id}`, activityData, config);
    
        dispatch({ type: UPDATE_ACTIVITY_SUCCESS, payload: data.success });
    } catch (error) {
        dispatch({ type: UPDATE_ACTIVITY_FAIL, payload: error.response.data.message });
    }
}

//activity details
export const activityDetailsAction = (id) => async (dispatch) => {
    
    try {
        dispatch({ type: ACTIVITY_DETAILS_REQUEST });

        const { data } = await axios.get(`/api/v1/view/activity/${id}`);

        dispatch({ type: ACTIVITY_DETAILS_SUCCESS, payload: data.activity });
    } catch (error) {
        dispatch({ type: ACTIVITY_DETAILS_FAIL, payload: error.response.data.message });
    }


}

//clear errors
export const clearErrors = () => async (dispatch) => {
    dispatch({ type: CLEAR_ERRORS });

}