import { NEW_ACTIVITY_FAIL, NEW_ACTIVITY_REQUEST, NEW_ACTIVITY_SUCCESS,UPDATE_ACTIVITY_FAIL, UPDATE_ACTIVITY_REQUEST, UPDATE_ACTIVITY_SUCCESS,DELETE_ACTIVITY_FAIL, DELETE_ACTIVITY_REQUEST, DELETE_ACTIVITY_SUCCESS
    ,ALL_ACTIVITY_FAIL, ALL_ACTIVITY_REQUEST, ALL_ACTIVITY_SUCCESS, CLEAR_ERRORS, 
    ACTIVITY_DETAILS_REQUEST,
    ACTIVITY_DETAILS_SUCCESS,
    ACTIVITY_DETAILS_FAIL} from "../constants/activityConstants";

export const activityReducer = (state = { activities: [] }, action) => {
    switch (action.type) {
        case ALL_ACTIVITY_REQUEST:
            return {
                loading: true,
                activities: []
            };
        case ALL_ACTIVITY_SUCCESS:
            return {
                loading: false,
                activities: action.payload
            };
        case ALL_ACTIVITY_FAIL:
            return {
                loading: false,
                error: action.payload
            };
        case CLEAR_ERRORS:
            return {
                ...state,
                error: null
            };
        default:
            return state;
    }
}

export const newActivityReducer = (state = {}, action) => {
    switch (action.type) {
        case NEW_ACTIVITY_REQUEST:
            return {
                ...state,
                loading: true
            }

        case NEW_ACTIVITY_SUCCESS:
            return {
                ...state,
                loading: false,
                success: action.payload
            }

        case NEW_ACTIVITY_FAIL:
            return {
                ...state,
                loading: false,
                error: action.payload
            }

        case CLEAR_ERRORS:
            return {
                ...state,
                error: null
            }

        default:        
            return state;
    }
}

export const activityAlterReducer = (state = {}, action) => {
    switch (action.type) {
        case DELETE_ACTIVITY_REQUEST:
            case UPDATE_ACTIVITY_REQUEST:
            return {
                ...state,
                loading: true
            };
        case UPDATE_ACTIVITY_SUCCESS:
            return {
                ...state,
                loading: false,
                isUpdated: action.payload
            }

        case DELETE_ACTIVITY_SUCCESS:
            return {
                ...state,
                loading: false,
                isDeleted: action.payload
            };
          
        case UPDATE_ACTIVITY_FAIL:    
            case DELETE_ACTIVITY_FAIL:
            return {
                ...state,
                loading: false,
                error: action.payload           

            };

        case CLEAR_ERRORS:
            return {
                ...state,
                error: null
            };
        default:
            return state;
    }
}   

export const activityDetailsReducer = (state = { activity: {} }, action) => {
    switch (action.type) {
        case ACTIVITY_DETAILS_REQUEST:
            return {
                ...state,
                loading: true
            }
        case ACTIVITY_DETAILS_SUCCESS:
            return {
                ...state,
                loading: false,
                activity: action.payload
            }
        case ACTIVITY_DETAILS_FAIL:
            return {
                ...state,
                loading: false,
                error: action.payload
            }
        case CLEAR_ERRORS:
            return {
                ...state,
                error: null
            }
        default:
            return state
    }
}