import React from "react";
import { Link } from "react-router-dom";
import './FoodCard.css';

const FoodCard = ({ food }) => {
    if (!food) {
        return <div>Error: No food data available.</div>;
    }

    return (
        <Link
            className="productCard"
            to={{
                pathname: `/food/${food.Food_Name}`, // URL Path with food name
                state: { food }  // Pass the entire food object to the state
            }}
        >
            <img src={food.Links} alt={food.Food_Name} height={200} />
            <p>{food.Food_Name}</p>
            <p>{food.Ingredients}</p>
            <p>{food.diet}</p>
        </Link>
    );
};

export default FoodCard;
