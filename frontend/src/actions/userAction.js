import {
    LOGOUT_SUCCESS,
    LOGOUT_FAIL,
    LOAD_USER_FAIL,
    LOAD_USER_REQUEST,
    LOAD_USER_SUCCESS,
    UPDATE_PASSWORD_FAIL,
    UPDATE_PASSWORD_REQUEST,
    UPDATE_PASSWORD_SUCCESS,
    UPDATE_PROFILE_FAIL,
    UPDATE_PROFILE_REQUEST,
    UPDATE_PROFILE_SUCCESS,
    RESET_PASSWORD_FAIL,
    RESET_PASSWORD_REQUEST,
    RESET_PASSWORD_SUCCESS,
    REGISTER_USER_FAIL,
    REGISTER_USER_REQUEST,
    REGISTER_USER_SUCCESS,
    ALL_USERS_FAIL,
    ALL_USERS_REQUEST,
    ALL_USERS_SUCCESS,
    USER_DETAILS_FAIL,
    USER_DETAILS_REQUEST,
    USER_DETAILS_SUCCESS,
    LOGIN_FAIL,
    LOGIN_REQUEST,
    LOGIN_SUCCESS,
    CLEAR_ERRORS,
    FORGET_PASSWORD_FAIL,
    FORGET_PASSWORD_REQUEST,
    FORGET_PASSWORD_SUCCESS,
    DELETE_USER_FAIL,
    DELETE_USER_REQUEST,
    DELETE_USER_SUCCESS,
    UPDATE_USER_REQUEST,
    UPDATE_USER_SUCCESS,
    UPDATE_USER_FAIL,
    ALL_FEEDBACKS_FAIL,
    ALL_FEEDBACKS_REQUEST,
    ALL_FEEDBACKS_SUCCESS,
    ADD_FEEDBACK_REQUEST,
    ADD_FEEDBACK_FAIL,
    ADD_FEEDBACK_SUCCESS
} from "../constants/userConstants";
import axios from "axios";

//register
export const registerAction = (userData) => async (dispatch) => {
    try {
        dispatch({ type: REGISTER_USER_REQUEST });

        const config = { headers: { "Content-Type": "application/json" } };

        const { data } = await axios.post(`/api/v1/register`, userData, config);

        const userId = data.user._id; // Extract the user ID from the response
        sessionStorage.setItem("userId", userId); // Store it temporarily
        console.log("User registered, ID:", userId);
        console.log(userData)
        dispatch({ type: REGISTER_USER_SUCCESS, payload: data.user });
    } catch (error) {
        dispatch({
            type: REGISTER_USER_FAIL,
            payload: error.response.data.message,
        });
    }

}

export const questionAction = (userQuestionData) => async (dispatch) => {

    const userId = sessionStorage.getItem("userId"); // Retrieve the stored user ID

    if (!userId) {
        console.error("User ID not found");
        return;
    }

    try {

        dispatch({ type: REGISTER_USER_REQUEST });

        const config = { headers: { "Content-Type": "application/json" } };

        const { data } = await axios.put(`/api/v1/question/${userId}`, userQuestionData, config);

        console.log(userQuestionData)
        
        dispatch({ type: REGISTER_USER_SUCCESS, payload: data.user });
    
    } catch (error) {
        dispatch({
            type: REGISTER_USER_FAIL,
            payload: error.response.data.message,
        });
    }

}

//login
export const loginAction = (email, password) => async (dispatch) => {
    try {
        dispatch({ type: LOGIN_REQUEST });

        const config = { headers: { "Content-Type": "application/json" } };

        const { data } = await axios.post(
            `/api/v1/login`,  
            { email, password },
            config
        );   

        dispatch({ type: LOGIN_SUCCESS, payload: data.user });
        const userId = data.user._id; // Extract the user ID from the response
        sessionStorage.setItem("userId", userId); 
    } catch (error) {
        dispatch({ type: LOGIN_FAIL, payload: error.response.data.message });
    }
};

//load user
export const loadUserAction = () => async (dispatch) => {
    try {
        dispatch({ type: LOAD_USER_REQUEST });

        const { data } = await axios.get(`/api/v1/me`);

        dispatch({ type: LOAD_USER_SUCCESS, payload: data.user });
    } catch (error) {
        dispatch({ type: LOAD_USER_FAIL, payload: error.response.data.message });
    }
}

//logout user
export const logoutAction = () => async (dispatch) => {
    try {
        await axios.get(`/api/v1/logout`);
        dispatch({ type: LOGOUT_SUCCESS });
    } catch (error) {
        dispatch({ type: LOGOUT_FAIL, payload: error.response.data.message });
    }
}

//update profile
export const updateProfileAction = (userData) => async (dispatch) => {
    try {
        dispatch({ type: UPDATE_PROFILE_REQUEST });

        const config = { headers: { "Content-Type": "multipart/form-data" } };

        const { data } = await axios.put(`/api/v1/update/profile`, userData, config);

        dispatch({ type: UPDATE_PROFILE_SUCCESS, payload: data.success });
    } catch (error) {
        dispatch({
            type: UPDATE_PROFILE_FAIL,
            payload: error.response.data.message,
        });
    }

}

//Forget Password
export const forgetPasswordAction = (email) => async (dispatch) => {
    try {
        dispatch({ type: FORGET_PASSWORD_REQUEST });

        console.log(email)
        const config = {
            headers: {
                "Content-Type": "application/json" // Correct Content-Type for FormData
            }
        };

        const { data } = await axios.post(`/api/v1/forgot`, email, config);
        console.log(email)

        console.log(data)

        dispatch({ type: FORGET_PASSWORD_SUCCESS, payload: data.message });
    } catch (error) {
        dispatch({
            type: FORGET_PASSWORD_FAIL,
            payload: error.response?.data?.message || "Something went wrong",
        });
    }
};


//Reset Password
export const resetPasswordAction = (token, password) => async (dispatch) => {
    try {
        dispatch({ type: RESET_PASSWORD_REQUEST });

        const config = {

            headers: {
                "Content-Type": "multipart/form-data" // Correct Content-Type for FormData
            }
        };

        const { data } = await axios.put(`/api/v1/password/reset/${token}`, password, config);

        dispatch({ type: RESET_PASSWORD_SUCCESS, payload: data.success });

    } catch (error) {
        dispatch({
            type: RESET_PASSWORD_FAIL,
            payload: error.response?.data?.message || "Something went wrong",
        });
    }
}

//update password     
export const updatePasswordAction = (passwords) => async (dispatch) => {
    try {
        dispatch({ type: UPDATE_PASSWORD_REQUEST });

        const config = {
            headers: {
                "Content-Type": "application/json" // Correct Content-Type for FormData
            }
        };

        const { data } = await axios.put(`/api/v1/password/update`, passwords, config);

        dispatch({ type: UPDATE_PASSWORD_SUCCESS, payload: data.success });
    } catch (error) {
        dispatch({ type: UPDATE_PASSWORD_FAIL, payload: error.response.data.message });
    }
}

//all user list
export const listUsersAction = () => async (dispatch) => {
    try {
        dispatch({ type: ALL_USERS_REQUEST });

        const { data } = await axios.get(`/api/v1/getusers`);

        dispatch({ type: ALL_USERS_SUCCESS, payload: data.users });
    } catch (error) {
        dispatch({ type: ALL_USERS_FAIL, payload: error.response.data.message });
    }
}

//user details
export const userDetailsAction = (id) => async (dispatch) => {
    try {
        dispatch({ type: USER_DETAILS_REQUEST });

        const { data } = await axios.get(`/api/v1/view/${id}`);

        dispatch({ type: USER_DETAILS_SUCCESS, payload: data.user });

    } catch (error) {
        dispatch({ type: USER_DETAILS_FAIL, payload: error.response.data.message });
    }
}


//delete user
export const deleteUserAction = (id) => async (dispatch) => {
    try {
        dispatch({ type: DELETE_USER_REQUEST });

        const { data } = await axios.delete(`/api/v1/delete/${id}`);
        dispatch({ type: DELETE_USER_SUCCESS, payload: data });

    } catch (error) {
        dispatch({ type: DELETE_USER_FAIL, payload: error.response.data.message });
    }
}

//update user role
export const updateRoleAction = (id, userData) => async (dispatch) => {
    try {
        dispatch({ type: UPDATE_USER_REQUEST });

        const config = { headers: { "Content-Type": "application/json" } };

        const { data } = await axios.put(
            `/api/v1/updaterole/${id}`,
            userData,
            config
        );

        dispatch({ type: UPDATE_USER_SUCCESS, payload: data.success });
    } catch (error) {
        dispatch({
            type: UPDATE_USER_FAIL,
            payload: error.response.data.message,
        });
    }
}

export const allFeedbackaction = () => async (dispatch) => {
    try {
        dispatch({ type: ALL_FEEDBACKS_REQUEST });

        const { data } = await axios.get(`/api/v1/feedback`);

        dispatch({ type: ALL_FEEDBACKS_SUCCESS, payload: data.feedbacks });
    } catch (error) {
        dispatch({ type: ALL_FEEDBACKS_FAIL, payload: error.response.data.message });
    }
}


export const newFeedbackaction = (formdata) => async (dispatch) => {

    try {
        dispatch({ type: ADD_FEEDBACK_REQUEST });

        const config = { headers: { "Content-Type": "application/json" } };

        const { data } = await axios.post(`/api/v1/add/feedback`, formdata, config);

        dispatch({ type: ADD_FEEDBACK_SUCCESS, payload: data.message });

    } catch (error) {
        dispatch({ type: ADD_FEEDBACK_FAIL, payload: error.response.data.message });
    }


}


//clear errors
export const clearErrors = () => async (dispatch) => {
    dispatch({ type: CLEAR_ERRORS });

}