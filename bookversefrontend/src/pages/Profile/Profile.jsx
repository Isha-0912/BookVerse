import React from "react";
import Navbar from "../../components/Navbar/Navbar";
import Footer from "../../components/Footer/Footer";
import "./Profile.css";

function Profile(){

    return(

        <>

            <Navbar/>

            <div className="profile">

                <div className="profile-card">

                    <h1>Isha</h1>

                    <p>Email : isha@email.com</p>

                    <p>Books Read : 24</p>

                    <p>Wishlist : 15</p>

                </div>

            </div>

            <Footer/>

        </>

    );

}

export default Profile;