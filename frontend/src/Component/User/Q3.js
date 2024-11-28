import React, { Fragment, useState } from 'react';
import './Q3.css';
import foodque from '../../images/foodques.png';
import { useHistory } from 'react-router-dom/cjs/react-router-dom.min';
import { useAlert } from "react-alert";

const Q3 = () => {

    const alert = useAlert();
    const history = useHistory();

    const [status, setStatus] = useState();

    const handleSubmit = () => {
        if (!status) {
            alert.error("Please select an option");
            return;
        }
        else {
            alert.success("Onward to the final step! 🌈");

            const data = { status };

            sessionStorage.setItem("FoodInfo",  JSON.stringify(data));
            history.push("/q4");
        }
    }

    return (
        <Fragment>
            <div class="containerQ3">
                <div class="rowQ3">
                    <div class="col-1Q3">
                        <div class="checkboxQ3">
                            <span>What do you prefer for food?</span> <br /><br />
                            <div>
                                <label>
                                    <input
                                        type="radio"
                                        name="status"
                                        value="veg"
                                        onChange={(e) => setStatus(e.target.value)}
                                    />
                                    Veg
                                </label>
                                <br /><br />
                                <label>
                                    <input
                                        type="radio"
                                        name="status"
                                        value="non-veg"
                                        onChange={(e) => setStatus(e.target.value)}
                                    />
                                    Non-Veg
                                </label>
                                <br /><br />
                                <label>
                                    <input
                                        type="radio"
                                        name="status"
                                        value="Both"
                                        onChange={(e) => setStatus(e.target.value)}
                                    />
                                    Both
                                </label>
                            </div>
                        </div>
                        <div className='col-3Q3'>
                                <img src={foodque} alt="foodques" />
                        </div>
                    </div>
                </div>
                <div class="col-2Q3">
                    <a href='/q2'><button className="back-button3">Back</button></a>
                    <button onClick={handleSubmit}>Next</button>
                </div>
            </div>
        </Fragment>
    );
};

export default Q3;
