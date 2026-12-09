import React from "react";

const Crash = () => {
    throw new Error("Database password is incorrect");
    
};

export default Crash;