import React, { Fragment, useEffect } from "react";
import MetaData from "../Layout/MetaData";
import Loader from "../Layout/Loader/Loader";
import Sidebar from "./Sidebar";
import { Chart, ArcElement, Tooltip, Legend, Title, PieController } from 'chart.js';
import "./AdminHome.css";

Chart.register(ArcElement, Tooltip, Legend, Title, PieController);

const AdminHome = () => {
    // const loading = useSelector((state) => state.user);
    const loading = '';

    useEffect(() => {
        const ctx1 = document.getElementById('foodChart').getContext('2d');
        new Chart(ctx1, {
            type: 'pie',
            data: {
                labels: ['Pizza', 'Sushi', 'Burger', 'Tacos'],
                datasets: [{
                    label: 'Food Preferences',
                    data: [30, 25, 20, 25],
                    backgroundColor: [
                        'rgba(255, 99, 132, 0.2)',
                        'rgba(54, 162, 235, 0.2)',
                        'rgba(255, 206, 86, 0.2)',
                        'rgba(75, 192, 192, 0.2)',
                    ],
                    borderColor: [
                        'rgba(255, 99, 132, 1)',
                        'rgba(54, 162, 235, 1)',
                        'rgba(255, 206, 86, 1)',
                        'rgba(75, 192, 192, 1)',
                    ],
                    borderWidth: 1
                }]
            },
            options: {
                responsive: true,
                plugins: {
                    legend: {
                        position: 'top',
                    },
                    title: {
                        display: true,
                        text: 'Food Preferences'
                    }
                }
            }
        });

        const ctx2 = document.getElementById('musicChart').getContext('2d');
        new Chart(ctx2, {
            type: 'pie',
            data: {
                labels: ['Pop', 'Rock', 'Hip Hop', 'Jazz'],
                datasets: [{
                    label: 'Music Preferences',
                    data: [40, 25, 20, 15],
                    backgroundColor: [
                        'rgba(255, 159, 64, 0.2)',
                        'rgba(153, 102, 255, 0.2)',
                        'rgba(255, 99, 132, 0.2)',
                        'rgba(54, 162, 235, 0.2)',
                    ],
                    borderColor: [
                        'rgba(255, 159, 64, 1)',
                        'rgba(153, 102, 255, 1)',
                        'rgba(255, 99, 132, 1)',
                        'rgba(54, 162, 235, 1)',
                    ],
                    borderWidth: 1
                }]
            },
            options: {
                responsive: true,
                plugins: {
                    legend: {
                        position: 'top',
                    },
                    title: {
                        display: true,
                        text: 'Music Preferences'
                    }
                }
            }
        });

        const ctx3 = document.getElementById('activityChart').getContext('2d');
        new Chart(ctx3, {
            type: 'pie',
            data: {
                labels: ['Indoor', 'Outdoor', 'Sports', 'Arts'],
                datasets: [{
                    label: 'Activity Preferences',
                    data: [35, 30, 20, 15],
                    backgroundColor: [
                        'rgba(255, 99, 132, 0.2)',
                        'rgba(54, 162, 235, 0.2)',
                        'rgba(255, 206, 86, 0.2)',
                        'rgba(75, 192, 192, 0.2)',
                    ],
                    borderColor: [
                        'rgba(255, 99, 132, 1)',
                        'rgba(54, 162, 235, 1)',
                        'rgba(255, 206, 86, 1)',
                        'rgba(75, 192, 192, 1)',
                    ],
                    borderWidth: 1
                }]
            },
            options: {
                responsive: true,
                plugins: {
                    legend: {
                        position: 'top',
                    },
                    title: {
                        display: true,
                        text: 'Activity Preferences'
                    }
                }
            }
        });
    }, []);

    return (
        <Fragment>
            <MetaData title="Admin Home" />
            {
                loading ? <Loader /> : (
                    <Fragment>
                        <Sidebar />
                        <div className="admincontent">
                            <div className="chartheader">
                                <div className="vr_chart_line1"></div>
                                <h2 className='charth'>Dash<span className="chart-text">board</span></h2>
                                <div className="vr_chart_line2"></div>
                            </div>
                            <div className="chart-container">
                                <div className="chart">
                                    <h4>Food Chart</h4>
                                    <canvas id="foodChart"></canvas>
                                </div>
                                <div className="chart">
                                    <h4>Music Chart</h4>
                                    <canvas id="musicChart"></canvas>
                                </div>
                                <div className="chart">
                                    <h4>Activity Chart</h4>
                                    <canvas id="activityChart"></canvas>
                                </div>
                            </div>
                        </div>
                    </Fragment>
                )
            }
        </Fragment>
    );
}

export default AdminHome;
