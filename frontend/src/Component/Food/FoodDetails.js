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
            <div>
                <p><b>Ingredients:</b> {food.Ingredients}</p>
                <p><b>Diet:</b> {food.Diet}</p>
                <p><b>Course:</b> {food.Course}</p>
                <p><b>Popularity:</b> {food.Popularity}</p>
            </div>
            
            <h2>Find the best recipe videos for {food.Food_Name}</h2>
            <a 
                href={`https://www.youtube.com/results?search_query=${encodeURIComponent(food.Food_Name + ' recipe')}`} 
                target="_blank" 
                rel="noopener noreferrer"
            >
                <button>Click to View Recipe Videos</button>
            </a>    

                <h2>Order {food.Food_Name} from Zomato</h2>
            <a 
                href={zomatoSearchUrl} 
                target="_blank" 
                rel="noopener noreferrer"
            >
                <button>Order from Zomato</button>
            
            </a>
        </div>
    );
};

export default FoodDetails;
