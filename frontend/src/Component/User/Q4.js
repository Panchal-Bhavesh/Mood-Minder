import React, { Fragment, useState,useEffect } from 'react';
import './Q4.css';
import { useSelector, useDispatch } from "react-redux";
import { registerAction, clearErrors } from "../../actions/userAction";
import MetaData from "../Layout/MetaData";
import activityque from '../../images/activity-g.png';
import { useHistory } from 'react-router-dom/cjs/react-router-dom.min';
import { useAlert } from "react-alert";

const Q4 = ({ location }) => {

    const alert = useAlert();
    const history = useHistory();
    const dispatch = useDispatch();
    
    const { user = {} } = useSelector(state => state);
    const { error, isAuthenticated } = user;

    const [activity, setStatus] = useState();

    const handleSubmit = (e) => {
        e.preventDefault();

        const myForm = new FormData();

        const registerInfo = sessionStorage.getItem('RegisterInfo')
        const data = JSON.parse(registerInfo);

        myForm.set("name", data.name);
        myForm.set("dob", data.dob);
        myForm.set("avatar", data.avatar);
        myForm.set("phone", data.phone);
        myForm.set("gender", data.gender);
        myForm.set("email", data.email);
        myForm.set("password", data.password);
        myForm.set("role", data.role);

        myForm.set("activity", activity);

        const ArtistInfo = sessionStorage.getItem('ArtistInfo')
        const d1 = JSON.parse(ArtistInfo);
        myForm.set("artist",d1)

        const MusicInfo = sessionStorage.getItem('MusicInfo')
        const d2 = JSON.parse(MusicInfo);
        myForm.set("music",d2)

        const FoodInfo = sessionStorage.getItem('FoodInfo')
        const d3 = JSON.parse(FoodInfo);
        myForm.set("food",d3.status)

        dispatch(registerAction(myForm));
        alert.success("Woohoo! 🌼 Your info is all set and ready to shine! On to the next fun step! 🚀");
    }

    const redirect = location.search ? location.search.split("=")[1] : "/account";
    
    useEffect(() => {
        if (error) {
            alert.error(error);
            dispatch(clearErrors());
        }

        if (isAuthenticated) {
            history.push(redirect);
        }

    }, [dispatch, error, alert, history, isAuthenticated, redirect]);

    return (
        <Fragment>
            <MetaData title={`Question 4`} />
            <div class="containerQ4">
                <div class="rowQ4">
                    <div class="col-1Q4">
                        <div class="checkboxQ4">
                            <span>What type of activity do you prefer?</span> <br /><br />
                            <div>
                                <label>
                                    <input
                                        type="radio"
                                        name="activity"
                                        value="outdoor"
                                        onChange={(e) => setStatus(e.target.value)}
                                    />
                                    Outdoor
                                </label>
                                <br /><br />
                                <label>
                                    <input
                                        type="radio"
                                        name="activity"
                                        value="indoor"
                                        onChange={(e) => setStatus(e.target.value)}
                                    />
                                    Indoor
                                </label>
                                <br /><br />
                                <label>
                                    <input
                                        type="radio"
                                        name="activity"
                                        value="both"
                                        onChange={(e) => setStatus(e.target.value)}
                                    />
                                    Both
                                </label>
                            </div>

                        </div>
                    </div>
                    <div class="col-2Q4">
                        <img src={activityque} alt="activityque" /> <br />
                        <a href='/register'><button className="back-button4">Back</button></a>
                        <button onClick={handleSubmit}>Submit</button>
                    </div>
                </div>
            </div>
        </Fragment>
    );
};

export default Q4;
