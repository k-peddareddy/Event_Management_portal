import React, { createContext, useState } from "react";

export const AuthContext = createContext();

const AuthContextProvider = ({ children }) => {

    const [isLoggedIn, setIsLoggedIn] = useState(
        !!localStorage.getItem("token")
    );

    return (
        <AuthContext.Provider
            value={{
                isLoggedIn,
                setIsLoggedIn
            }}
        >
            {children}
        </AuthContext.Provider>
    );
};

export default AuthContextProvider;