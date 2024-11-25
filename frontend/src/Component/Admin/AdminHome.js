import React, { useEffect, useState } from "react";
import MetaData from "../Layout/MetaData";
import Loader from "../Layout/Loader/Loader";
import Sidebar from "./Sidebar";
import { Bar, Pie, Line } from "react-chartjs-2";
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
  ArcElement,
  PointElement,
  LineElement,
  TimeScale,
} from "chart.js";

import { allFeedbackaction, clearErrors, listUsersAction } from "../../actions/userAction";
import { useAlert } from "react-alert";

// Register Chart.js components
ChartJS.register(
  CategoryScale,
  LinearScale,
  BarElement,
  Title,
  Tooltip,
  Legend,
  ArcElement,
  PointElement,
  LineElement,
  TimeScale
);

const AdminHome = () => {
  const dispatch = useDispatch();
  const alert = useAlert();

  const [loading, setLoading] = useState(true); // Loading state
  const [chartData, setChartData] = useState({
    labels: ["1", "2", "3", "4", "5"], // Default chart labels
    datasets: [
      {
        label: "Number of Users",
        data: [0, 0, 0, 0, 0], // Default data with zero values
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

  const [ageChartData, setAgeChartData] = useState({
    labels: ["0-18","18-24", "25-34", "35-44", "45-54", "55+"], // Age groups
    datasets: [
      {
        label: "Users Distribution by Age Group",
        data: [0, 0, 0, 0, 0, 0], // Default data
        backgroundColor: [
          "#ff9800",  
          "#ff6384",
          "#36a2eb",
          "#cc65fe",
          "#ffce56",
          "#8bc34a",
        ],
      },
    ],
  });

  const [userRegistrationData, setUserRegistrationData] = useState({
    labels: [], // Month-Year labels
    datasets: [
      {
        label: "User Registrations",
        data: [],
        fill: false,
        borderColor: "#36a2eb",
        tension: 0.1,
      },
    ],
  });

  const {
    loading: sloading,
    error,
    feedbacks,
  } = useSelector((state) => state.allFeedback);

  const { users } = useSelector((state) => state.users);

  // Bar chart options for vertical bars and size adjustment
  const chartOptions = {
    responsive: true,
    maintainAspectRatio: false, // Prevents the chart from being stretched
    indexAxis: "y",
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
        beginAtZero: true,
        title: {
          display: true,
          text: "Number of Users",
        },
        ticks: {
          callback: function (value) {
            return Number.isInteger(value) ? value : null;
          },
          stepSize: 1,
        },
      },
      y: {
        title: {
          display: true,
          text: "Ratings",
        },
      },
    },
  };

  const calculateAge = (dob) => {
    const birthDate = new Date(dob);
    const today = new Date();
    let age = today.getFullYear() - birthDate.getFullYear();
    const month = today.getMonth();
    if (
      month < birthDate.getMonth() ||
      (month === birthDate.getMonth() && today.getDate() < birthDate.getDate())
    ) {
      age--;
    }
    return age;
  };


  const groupUsersByMonth = (users) => {
    const groupedData = {};
    users.forEach((user) => {
      const registrationDate = new Date(user.dob); // Assuming dob represents registration date
      const monthYear = `${registrationDate.getMonth() + 1}-${registrationDate.getFullYear()}`;
      if (groupedData[monthYear]) {
        groupedData[monthYear]++;
      } else {
        groupedData[monthYear] = 1;
      }
    });

    // Sort the keys (month-year) in chronological order
    const sortedKeys = Object.keys(groupedData).sort((a, b) => {
      const [monthA, yearA] = a.split("-").map(Number);
      const [monthB, yearB] = b.split("-").map(Number);
      return yearA - yearB || monthA - monthB;
    });

    return {
      labels: sortedKeys,
      data: sortedKeys.map((key) => groupedData[key]),
    };
  };


  useEffect(() => {
    if (error) {
      alert.error(error);
      dispatch(clearErrors());
    }

    if (!feedbacks.length) {
      dispatch(allFeedbackaction());
    }

    if(!users.length) {
        dispatch(listUsersAction());
    }
    if (feedbacks && Array.isArray(feedbacks) && feedbacks.length > 0) {
      const ratingsCount = [0, 0, 0, 0, 0]; // Ratings count for 1-5

      feedbacks.forEach((feedback) => {
        if (feedback.rating >= 1 && feedback.rating <= 5) {
          ratingsCount[feedback.rating - 1]++;
        }
      });

      const totalFeedbackCount = feedbacks.filter(
        (feedback) => feedback.rating >= 1 && feedback.rating <= 5
      ).length; // Count feedbacks with ratings 1-5
      const averageRatingCalc = (
        feedbacks
          .filter((feedback) => feedback.rating >= 1 && feedback.rating <= 5)
          .reduce((acc, feedback) => acc + feedback.rating, 0) /
        totalFeedbackCount
      ).toFixed(1);

      setTotalUsers(totalFeedbackCount);
      setAverageRating(averageRatingCalc);

      setChartData({
        labels: ["1", "2", "3", "4", "5"], // Ratings from 1 to 5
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
    }
    // else if (feedbacks) {
    //    setLoading(false); // No feedbacks, stop loading
    //}

    if (users && Array.isArray(users) && users.length > 0) {
      const ageGroups = [0, 0, 0, 0, 0, 0]; // Count for age groups: 18-24, 25-34, 35-44, 45-54, 55+
      users.forEach((user) => {
        const age = calculateAge(user.dob);
        if(age > 0 && age < 18) ageGroups[5]++;
        else if (age >= 18 && age <= 24) ageGroups[0]++;
        else if (age >= 25 && age <= 34) ageGroups[1]++;
        else if (age >= 35 && age <= 44) ageGroups[2]++;
        else if (age >= 45 && age <= 54) ageGroups[3]++;
        else if (age >= 55) ageGroups[4]++;
      });


      setAgeChartData({
        labels: ["0-18","18-24", "25-34", "35-44", "45-54", "55+"],
        datasets: [
          {
            label: "Users Distribution by Age Group",
            data: ageGroups,
            backgroundColor: [
              "#ff9800",
              "#ff6384",
              "#36a2eb",
              "#cc65fe",
              "#ffce56",
              "#8bc34a",
            ],
          },
        ],
      });

      const { labels, data } = groupUsersByMonth(users);
      setUserRegistrationData({
        labels,
        datasets: [
          {
            label: "User Registrations",
            data,
            fill: false,
            borderColor: "#36a2eb",
            tension: 0.1,
          },
        ],
      });

    }
    setLoading(false);
  }, [feedbacks, users, dispatch, alert, error]);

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
              
              <h2 className="charth">
              <div className="vr_chart_line1"></div>
                Dash<span className="chart-text">board</span>
                <div className="vr_chart_line2"></div>
              </h2>
            </div>

            {/* Bar Chart */}
            <div
              className="dashboard-chart"
              style={{ height: "500px", width: "800px" }}
            >
              <Bar data={chartData} options={chartOptions} />
            </div>

            {/* Pie Chart for Age Group Distribution */}
            <div
              className="dashboard-chart"
              style={{ height: "400px", width: "800px" }}
            >
                <div className="pie-chart-canvas" >
              <Pie 
                data={ageChartData}
                options={{
                  responsive: true,
                  plugins: {
                    legend: {
                      position: "top",
                    },
                    title: {
                      display: true,
                      text: "User Age Group Distribution",
                    },
                  },
                }}
              />
              </div>
            </div>

            {/* Line Chart for User Registrations */}
            <div
              className="dashboard-chart"
              style={{ height: "400px", width: "800px" }}
            >
              <Line
                data={userRegistrationData}
                options={{
                  responsive: true,
                  plugins: {
                    legend: {
                      position: "top",
                    },
                    title: {
                      display: true,
                      text: "User Registrations Over Time (Monthly)",
                    },
                  },
                }}
              />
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