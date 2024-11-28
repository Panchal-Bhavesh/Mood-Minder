import React from 'react';
import axios from 'axios';
import { useEffect, useState } from 'react';
import { BrowserRouter as Router, Route, Switch, Redirect } from 'react-router-dom';
import { useSelector } from 'react-redux';

import { loadUserAction } from './actions/userAction';
import Header from './Component/Layout/Header';
import UserOptions from './Component/Layout/UserOptions';
import ProtectedRoute from './Component/Route/ProtectedRoute';
import NotFound from './Component/Layout/NotFound/NotFound';
import Login from './Component/User/Login';
import Register from './Component/User/Register';
import Home from './Component/Home/Home';
import Account from './Component/User/Account';
import ChangePassword from './Component/Password/ChangePassword';
import ForgetPassword from './Component/Password/Forgetpassword';
import ResetPassword from './Component/Password/resetpassword';
import UpdateProfile from './Component/User/UpdateProfile';
import AdminHome from './Component/Admin/AdminHome';
import UserData from './Component/Admin/user/UserData';
import UpdateRole from './Component/Admin/user/UpdateRole';
import ViewUser from './Component/Admin/user/ViewUser';
import Listactivity from './Component/Admin/activity/Listactivity';
import AddActivity from './Component/Admin/activity/AddActivity';
import store from './Store';
import UpdateActivity from './Component/Admin/activity/UpdateActivity';
import ViewActivity from './Component/Admin/activity/ViewActivity';
import FeedbackAll from './Component/Admin/feedback/FeedbackAll';
import CreateFeedback from './Component/Feedback/CreateFeedback';
import Question1 from './Component/User/Q1';
import Question2 from './Component/User/Q2';
import Question3 from './Component/User/Q3';
import Question3_1 from './Component/User/Q3_1';
import Question4 from './Component/User/Q4';
import Activity from './Component/Activity/Activity';
import Food from './Component/Food/Food';
import Music from './Component/Music/Music';
import Weather from './Component/Recco/Weather';
import FoodDetails from './Component/Food/FoodDetails';
import MusicDetails from './Component/Music/MusicDetail';
import ActivityData from './Component/Activity/ActivityData';

function App() {

    const { isAuthenticated, user } = useSelector((state) => state.user);

    useEffect(() => {
        store.dispatch(loadUserAction());
    }, []);

    // window.addEventListener("contextmenu", (e) => e.preventDefault()); 

    const proxyUrl = process.env.PROXY;
    console.log(proxyUrl);

    return (
        <Router>
            <Header />
            {isAuthenticated && <UserOptions user={user} />}
            <Switch>
                <Route exact path="/register" component={Register} />
                <Route exact path="/forgetpassword" component={ForgetPassword} />
                <Route path="/password/reset/:token" component={ResetPassword} />
                <ProtectedRoute exact path="/changepassword" component={ChangePassword} />
                <ProtectedRoute exact path="/updateprofile" component={UpdateProfile} />
                <ProtectedRoute exact path="/admin/dashboard" component={AdminHome} isAdmin={true} />
                <ProtectedRoute exact path="/admin/user" component={UserData} isAdmin={true} />
                <ProtectedRoute path="/admin/user/:id" component={UpdateRole} isAdmin={true} />
                <ProtectedRoute exact path="/admin/activity/add" component={AddActivity} isAdmin={true} />
                <ProtectedRoute exact path="/admin/activity" component={Listactivity} isAdmin={true} />
                <ProtectedRoute path="/activity/edit/:id" component={UpdateActivity} isAdmin={true} />
                <ProtectedRoute path="/activity/view/:id" component={ViewActivity} isAdmin={true} />
                <ProtectedRoute path="/activity/:id" component={ViewActivity} isAdmin={true} />
                <ProtectedRoute exact path="/admin/user/view/:id" component={ViewUser} isAdmin={true} />
                <ProtectedRoute exact path="/admin/feedback/all" component={FeedbackAll} isAdmin={true} />
                <Route exact path="/feed" component={CreateFeedback} />
                <Route exact path="/q1" component={Question1} />
                <Route exact path="/q2" component={Question2} />
                <Route exact path="/q3" component={Question3} />
                <Route exact path="/q4" component={Question3_1} />
                <Route exact path="/q5" component={Question4} />
                <Route exact path="/view/:id" component={ViewUser} />
                <Route exact path="/activity" component={Activity} />
                <Route exact path="/act/:name" component={ActivityData} />
                <Route exact path="/food" component={Food} />
                <Route exact path="/food/:name" component={FoodDetails} />
                <Route exact path="/music" component={Music} />
                <Route exact path="/music/:name" component={MusicDetails} />
                <ProtectedRoute exact path="/account" component={Account} />
                <Route exact path="/login" component={Login} />
                <Route exact path="/we" component={Weather} />
                <Route exact path="/" render={() => <Redirect to="/home" />} />
                <Route exact path="/home" component={Home} />
                <Route component={NotFound} />
            </Switch>
        </Router>
    );
}

export default App;