import React, { createContext, useState, useEffect } from 'react';
import axiosInstance from '../utils/axiosInstance';
import { API_PATHS } from '../utils/apiPath';
// import { set } from 'mongoose';

export const UserContext = createContext(null);

const UserProvider = ({ children }) => {
    const [user, setUser] = useState(null);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const fetchUserData = async () => {
            const accessToken = localStorage.getItem('token');
            if (!accessToken) {
                setLoading(false);
                return;
            }

            try {
                const response = await axiosInstance.get(API_PATHS.AUTH.GET_PROFILE);
                setUser(response.data);
            } catch (error) {
                console.error("User not authenticated", error);
            } finally {
                setLoading(false);
            }
        };

        // Run once on mount (only fetch if no user is set)
        if (!user) {
            fetchUserData();
        } else {
            setLoading(false);
        }
    }, []);

    const updateUser = (userData) => {
        setUser(userData);
        if (userData?.token) {
            localStorage.setItem('token', userData.token);
        }
        setLoading(false);
    };

    const logout = () => {
        setUser(null);
        localStorage.removeItem('token');
    };


    return (
        <UserContext.Provider value={{ user, loading, updateUser, logout }}>
            {children}
        </UserContext.Provider>
    );
};

export default UserProvider;