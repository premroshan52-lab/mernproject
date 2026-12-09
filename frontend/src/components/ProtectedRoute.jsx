import { useState, useEffect } from "react";
import { Navigate } from "react-router-dom";
import { getProfile } from "../services/StudentApi";

function ProtectedRoute({ children }) {

    const [valid, setValid] = useState(null);

    useEffect(() => {
        getProfile()
            .then(() => setValid(true))
            .catch(() => setValid(false));
    }, []);

    if (valid === null) {
        return <p>Loading...</p>;
    }

    if (!valid) {
        return <Navigate to="/login" replace />;
    }

    return children;
}

export default ProtectedRoute;