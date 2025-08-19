import axios from "axios";
import { createContext, useEffect, useState } from "react";
import { toast } from "react-toastify";

export const AppContext = createContext()

export const AppContextProfider = (props) => {
    axios.defaults.withCredentials = true; // Ensure cookies are sent with the reque st

    const backendUrl = import.meta.env.VITE_BACKEND_URL;
    const [isLoggedin, setIsLoggedin] = useState(false);
    const [userData, setUserData] = useState(null);

    const getAuthState= async () => {
        try {
            const {data}= await axios.get(backendUrl + '/api/auth/is-auth')
            if (data.success) {
                setIsLoggedin(true);
                getUserData();
            }
            //data.success ? setUserData(data.userData) : toast.error("Something went wrong")
        } catch (error) {
            toast.error(error.message || "Something went wrong")
        }
    }

    const getUserData = async () => {
        try {
            const {data}= await axios.get(backendUrl + '/api/user/data')
            data.success ? setUserData(data.userData) : toast.error(data.message)
        } catch (error) {
            toast.error(error.message || "Something went wrong")
        }
    }

    useEffect(() => {
        getAuthState();
    }, []);

    const value = {
        // Define any state or functions you want to provide to the context
        backendUrl,
        isLoggedin, setIsLoggedin,
        userData, setUserData,
        getUserData
    };

    return (
        <AppContext.Provider value={value}>
            {props.children}
        </AppContext.Provider>
    )
}