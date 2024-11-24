import { createStore,combineReducers,applyMiddleware } from "redux"
import thunk from "redux-thunk"
import {composeWithDevTools} from "redux-devtools-extension"
import { allFeedbacksReducer, allUsersReducer, forgetpasswordReducer, newFeedbackReducer, profileReducer, userDetailsReducer, userReducer } from "./reducers/userReducer"
import { activityAlterReducer, activityDetailsReducer, activityReducer, newActivityReducer } from "./reducers/activityReducer"
import { socketReducer, reccoActivityReducer, reccoFoodReducer, reccoMusicReducer, MusicReducer, FoodReducer, ActivityReducer, sendReccoReducer}  from "./reducers/reccoReducer"

const reducer = combineReducers({
    user: userReducer,
    forgetpassword: forgetpasswordReducer,
    profile: profileReducer,
    activities: activityReducer,
    activity: activityAlterReducer, 
    newActivity: newActivityReducer,
    activityDetails:activityDetailsReducer,
    users: allUsersReducer,
    userDetail: userDetailsReducer,
    allFeedback: allFeedbacksReducer,
    addFeedback: newFeedbackReducer,
    socket: socketReducer,
    reccoActivity: reccoActivityReducer,
    reccoFood: reccoFoodReducer,
    reccoMusic: reccoMusicReducer,
    music: MusicReducer,
    food: FoodReducer,
    activityData: ActivityReducer,
    sendRecc: sendReccoReducer
})  

let initialState = {}

const Store = createStore(
    reducer,
    initialState,
    composeWithDevTools(applyMiddleware(thunk)
))

export default Store