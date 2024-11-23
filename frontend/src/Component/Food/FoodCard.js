import React from "react";
import { Link } from "react-router-dom";
import './FoodCard.css';
const FoodCard = ({ food }) => {
    return (
        <Link className="productCard" to={`/food/${food._id}`}>
            {/* <img src={food.image.url} alt={food.name} /> */}
            <img src={food.Links} alt={food.Food_Name} height={200} />
            <p>{food.Food_Name}</p>
            <p>{food.Ingredients}</p>
            <p>{food.diet}</p>
        </Link>
    )
}

export default FoodCard;