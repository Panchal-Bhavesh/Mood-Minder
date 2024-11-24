import React, { useEffect, useState } from "react";
import MetaData from "../Layout/MetaData";
import Loader from "../Layout/Loader/Loader";
import Sidebar from "./Sidebar";
import { Bar } from "react-chartjs-2";
import { useSelector, useDispatch } from "react-redux";
import "./AdminHome.css";
import {
    Chart as ChartJS,
    CategoryScale,
    LinearScale,
    BarElement,
    Title,
    Tooltip,
    Legend,
} from "chart.js";
import { allFeedbackaction, clearErrors } from "../../actions/userAction";
import { useAlert } from "react-alert";

// Register Chart.js components
ChartJS.register(CategoryScale, LinearScale, BarElement, Title, Tooltip, Legend);

const AdminHome = () => {
    const dispatch = useDispatch();
    const alert = useAlert();

    const [loading, setLoading] = useState(true); // Loading state
    const [chartData, setChartData] = useState({
        labels: ["0", "1", "2", "3", "4", "5"], // Default chart labels
        datasets: [
            {
                label: "Number of Users",
                data: [0, 0, 0, 0, 0, 0], // Default data with zero values
                backgroundColor: [
                    "#ff6384",
                    "#36a2eb",
                    "#cc65fe",
                    "#ffce56",
                    "#8bc34a",
                    "#ff9800",
                ],
            },
        ],
    });
    const [averageRating, setAverageRating] = useState(0);
    const [totalUsers, setTotalUsers] = useState(0);

    // Bar chart options for vertical bars and size adjustment
    const chartOptions = {
        responsive: true,
        maintainAspectRatio: false, // Prevents the chart from being stretched
        plugins: {
            legend: {
                display: true,
                position: "top",
            },
            title: {
                display: true,
                text: "User Ratings Distribution",
            },
        },
        scales: {
            x: {
                title: {
                    display: true,
                    text: "Ratings",
                },
            },
            y: {
                beginAtZero: true,
                title: {
                    display: true,
                    text: "Number of Users",
                },
            },
        },
    };

    // Destructure state from Redux
    const { loading: sloading, error, feedbacks } = useSelector(
        (state) => state.allFeedback
    );

    useEffect(() => {
        if (error) {
            alert.error(error);
            dispatch(clearErrors());
        }

        if (!feedbacks.length) {
            dispatch(allFeedbackaction());
        }

        if (feedbacks && Array.isArray(feedbacks) && feedbacks.length > 0) {
            const ratingsCount = [0, 0, 0, 0, 0, 0]; // Ratings count for 0-5

            feedbacks.forEach((feedback) => {
                if (feedback.rating >= 0 && feedback.rating <= 5) {
                    ratingsCount[feedback.rating]++;
                }
            });

            const totalFeedbackCount = feedbacks.length;
            const averageRatingCalc = (
                feedbacks.reduce((acc, feedback) => acc + feedback.rating, 0) /
                totalFeedbackCount
            ).toFixed(1);

            setTotalUsers(totalFeedbackCount);
            setAverageRating(averageRatingCalc);

            setChartData({
                labels: ["0", "1", "2", "3", "4", "5"], // Ratings from 0 to 5
                datasets: [
                    {
                        label: "Number of Users",
                        data: ratingsCount,
                        backgroundColor: [
                            "#ff6384",
                            "#36a2eb",
                            "#cc65fe",
                            "#ffce56",
                            "#8bc34a",
                            "#ff9800",
                        ],
                    },
                ],
            });

            setLoading(false); // Stop loading when data is ready
        } else if (feedbacks) {
            setLoading(false); // No feedbacks, stop loading
        }
    }, [feedbacks, dispatch, alert, error]);

    return (
        <>
            <MetaData title="Admin Home" />
            {loading ? (
                <Loader /> // Loader while data is being processed
            ) : (
                <>
                    <Sidebar />
                    <div className="admincontent">
                        <div className="chartheader">
                            <div className="vr_chart_line1"></div>
                            <h2 className="charth">
                                Dash<span className="chart-text">board</span>
                            </h2>
                            <div className="vr_chart_line2"></div>
                        </div>

                        {/* Bar Chart */}
                        <div className="dashboard-chart" style={{ height: "300px", width: "500px" }}>
                            <Bar data={chartData} options={chartOptions} />
                        </div>

                        {/* Stats Section */}
                        <div className="dashboard-stats">
                            <div className="stat-box">
                                <h4>Avg User Rating</h4>
                                <p>{averageRating}</p>
                            </div>
                            <div className="stat-box">
                                <h4>No of Users</h4>
                                <p>{totalUsers}</p>
                            </div>
                        </div>
                    </div>
                </>
            )}
        </>
    );
};

export default AdminHome;
