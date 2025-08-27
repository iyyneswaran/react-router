import React from 'react';
import { useNavigate } from 'react-router-dom';

export default function Login() {
    //Hook to navigate programmatically
    const navigate = useNavigate();

    function onSubmit () {
        // code for checking user credentails
        // if credentialis are valid, login success
        navigate('/dashboard');
    };

    return (
        <>
            <h1>Login Page</h1>
            <button onClick={onSubmit}>Login</button>
        </>
    );
};