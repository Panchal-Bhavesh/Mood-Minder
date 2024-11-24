import React from "react";
import { useLocation } from "react-router-dom";
import './FoodDetails.css';

const FoodDetails = () => {
    const location = useLocation();  // Access the location object
    
    // Check if location.state is available before destructuring
    if (!location.state || !location.state.food) {
        return <div>Error: No food data available.</div>;
    }

    const { food } = location.state;  // Destructure food from location.state

    const zomatoSearchUrl = `https://www.zomato.com/search?q=${encodeURIComponent(food.Food_Name)}`;

    return (
        <div className="food-details">
            <h1>{food.Food_Name}</h1>
            <img src={food.Links} alt={food.Food_Name} height={300} />
            <p>Ingredients: {food.Ingredients}</p>
            <p>Diet: {food.diet}</p>
            <p>Course: {food.Course}</p>
            <p>Popularity: {food.Popularity}</p>

            <h2>Find the best recipe videos for {food.Food_Name}</h2>
            <a 
                href={`https://www.youtube.com/results?search_query=${encodeURIComponent(food.Food_Name + ' recipe')}`} 
                target="_blank" 
                rel="noopener noreferrer"
            >
                <button>Click to View Recipe Videos</button>

                <h2>Order {food.Food_Name} from Zomato</h2>
            <a 
                href={zomatoSearchUrl} 
                target="_blank" 
                rel="noopener noreferrer"
            >
                <button>Order from Zomato</button>
            </a>
            </a>
        </div>
    );
};

export default FoodDetails;
