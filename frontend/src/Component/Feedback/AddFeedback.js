import React, { Fragment, useEffect, useState } from "react";
import MetaData from "../Layout/MetaData";
import Loader from "../Layout/Loader/Loader";
import { useSelector, useDispatch } from "react-redux";
import { useAlert } from "react-alert";
import { clearErrors, newFeedbackaction } from "../../actions/userAction";
import "./AddFeedback.css";
import feddbackimg from "../../images/feedback.png";
import { Rating } from "@material-ui/lab";

   
const AddFeedback = () => {

    const { error,  loading } = useSelector((state) => state.newFeedback);
    const { user } = useSelector((state) => state.user);


    const [rating, setRating] = useState(0);
    const [comment, setComment] = useState("");

    const alert = useAlert();
    const dispatch = useDispatch();

    useEffect(() => {
        if (error) {
            alert.error(error);
            dispatch(clearErrors());
        }

    }, [dispatch, alert, error]);


    const add = (e) => {
        e.preventDefault();

        const formData = new FormData();

        formData.set("rating", rating);
        formData.set("comment", comment);
        formData.set("user", user._id);
        formData.set("name",user.name);

        console.log(comment,rating,user._id,user.name)

        dispatch(newFeedbackaction(formData));

    };
    return (
        <Fragment>
            <MetaData title="Add Feedback" />
            {loading ? (
                <Loader />
            ) : (
                <Fragment>
                    <MetaData title="Activity" />
                    {loading ? (
                        <Loader />
                    ) : (
                        <Fragment>
                            <div className="addfeedbackheader">
                                <div className="vr_addfeedback_line1"></div>
                                <h2 className='addfeedbackh'><span> Add</span> <span className="addfeedback-text">Feedback </span></h2>
                                <div className="vr_addfeedback_line2"></div>
                            </div>
                            <div class="main-content">
                                <div class="image-section">
                                    <img src={feddbackimg} alt="Feedback Illustration" />
                                </div>

                                <div className="vr_addfeedback"></div>
                                <form class="feedback-section" onSubmit={add}>
                                    <h2>Rate your experience</h2>
                                    <p>We highly value your feedback! Kindly take a moment to rate your experience and provide us with your valuable feedback.</p>
                                    <Rating
                                        onChange={(e) => setRating(e.target.value)}
                                        value={rating}
                                        size="large"
                                    />
                                    <textarea placeholder="Tell us about your experience" value={comment} onChange={(e) => setComment(e.target.value)}></textarea>
                                    <button className="btn-addfeedback">Send</button>
                                </form>
                            </div>
                        </Fragment>
                    )}
                </Fragment>
            )}
        </Fragment>
    );
};

export default AddFeedback;
