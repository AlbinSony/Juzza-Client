import React from 'react';
import { useSelector } from 'react-redux';
import { Navigate, Outlet } from "react-router-dom";

const AuthProtector = ({children}) => {
    const user = useSelector(state => state.auth.userInfo)

    if(!user){
       return <Navigate to='/login' replace />
    }
    return children
}

export default AuthProtector