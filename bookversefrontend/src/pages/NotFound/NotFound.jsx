import React from "react";
import { Link } from "react-router-dom";
import "./NotFound.css";

function NotFound(){

    return(

        <div className="not-found">

            <h1>404</h1>

            <p>Page Not Found</p>

            <Link to="/home">
                Go Back Home
            </Link>

        </div>

    );

}

export default NotFound;