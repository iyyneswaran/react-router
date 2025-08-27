import React from "react";
import { useParams } from "react-router-dom";

export default function User() {
    //from react-router-dom
    const {id} = useParams(); //destructuring the id from useParams and use the same name you gave as paramater in App.js

    return (
        <>
            <h1> User Profile Page </h1>
            <p>User ID is <b>{id}</b></p>
        </>
    );
};