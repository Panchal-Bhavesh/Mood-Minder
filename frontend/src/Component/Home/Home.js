import React, { Fragment } from "react";
import MetaData from "../Layout/MetaData";
// import feedback from "../../images/feedback.png";
import navlogo from "../../images/navlogo.png";
// import recc from "../../images/recomm.png";
// import img1 from "../../images/img1.png";
// import img2 from "../../images/img2.jpg";
// import img3 from "../../images/img3.jpg";
// import img4 from "../../images/img4.png";
// import img5 from "../../images/img5.png";
// import img6 from "../../images/img6.png";
// import img7 from "../../images/img7.png";
// import img8 from "../../images/img8.png";
// import img9 from "../../images/img9.png";
// import img10 from "../../images/img10.png";
// import img11 from "../../images/img11.png";
// import img12 from "../../images/img12.png";
// import activityg from "../../images/activity-g.png";
import "./Home.css";
import { useSelector } from "react-redux";

const Home = () => {

    const { isAuthenticated, user } = useSelector((state) => state.user);

    return (
        <Fragment>
            <MetaData title="Home" />
            <div>
                {
                    isAuthenticated ? (
                        <div className="header">

                            <div className="welcome">
                                <h1>Welcome {user && user.name}</h1>

                                <img src={navlogo} className="home-img" alt="img" />
                            </div>

                            {/* 
                <h2 className="rec">Recommendation</h2>

                <div id="recomm">
                    <div className="container">
                        <div className="row">
                            <div className="col-1">
                                <img src={recc} alt="img"/>
                            </div>
                            <div className="col-2">
                                <p>  Recommendation for <br/>
                                    Music, Food and  Activity (Indoor and Outdoor)</p>
                            </div>
                        </div>
                    </div>
                </div>

    

                <h2 className="music-recom">Music Recommendation</h2>
                <div className="music-container">
                    <div className="column">
                        <img src={img1} alt="img"/>
                    </div>
                    <div className="column">
                        <img src={img2} alt="img"/>
                    </div>
                    <div className="column">
                        <img src={img3} alt="img"/>
                    </div>
                </div>
                <button className="explore">Explore</button>

                <h2 className="food-recom">Food Recommendation</h2>
                <div className="food-container">
                    <div className="column">
                        <img src={img4} alt="img"/>
                        <p>Gujiya & Sweets</p>
                    </div>
                    <div className="column">
                        <img src={img5} alt="img"/>
                        <p>Burger</p>
                    </div>
                    <div className="column">
                        <img src={img6} alt="img"/>
                        <p>Dosa</p>
                    </div>
                </div>
                <button className="explore">Explore</button>

                <h2 className="activity-recom">Activity Recommendation</h2>

                <div id="recom">
                    <div className="container">
                        <div className="row1">
                            <div className="col1">
                                <p> Recommendation Activity for <br />
                                    Indoor and Outdoor</p>
                            </div>
                            <div className="col2">
                                <img src={activityg} alt="img"/>
                            </div>
                        </div>
                    </div>
                </div>

                <h2 className="indoor-recom">Indoor Recommendation</h2>

                <div className="indoor-container">
                    <div className="column">
                        <img src={img7} alt="img"/>

                    </div>
                    <div className="column">
                        <img src={img8} alt="img"/>

                    </div>
                    <div className="column">
                        <img src={img9} alt="img"/>

                    </div>
                </div>
                <button className="explore">Explore</button>


                <h2 className="outdoor-recom">Outdoor Recommendation</h2>

                <div className="outdoor-container">
                    <div className="column">
                        <img src={img10} alt="img"/>

                    </div>
                    <div className="column">
                        <img src={img11} alt="img"/>

                    </div>
                    <div className="column">
                        <img src={img12} alt="img"/>

                    </div>
                </div>
                <button className="explore">Explore</button> */}
                            {/* 
                <h2 className="feedback">Feedback</h2>

                <div id="fb">
                    <div className="container">
                        <div className="row">
                            <div className="col-1">
                                <img src={feedback} alt="img"/>
                            </div>
                            <div className="col-2">
                                <p> You can gives us your feedback to make <br />
                                    work this website more efficiently</p>
                                <button onClick={() => window.location.href = '/feed'} className="pro-btn">Provide Feedback</button>
                            </div>
                        </div>
                    </div>
                </div> */}

                            <div className="footer">
                                <div className="footer-container">
                                    <div className="footer-col">
                                        <div className="logo">
                                            <div className="nav-logo"><img src={navlogo} alt="img" /></div>
                                            <div className="mood"> Mood </div> <div className="minder">  Minder </div>
                                        </div>
                                        <div className="footer-row">
                                            <a href="#home">Home </a>
                                            <div className="vr"></div>
                                            <a href="#recommendation">Recommendation </a>
                                            <div className="vr"></div>
                                            <a href="#feedback">Feedback </a>
                                            <div className="vr"></div>
                                            <a href="#profile">Profile </a>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>
                    ) : (
                        <div>
                            <h1>Welcome to Mood Minder</h1>
                        </div>
                    )
                }
            </div>

        </Fragment>
    )
}

export default Home;
