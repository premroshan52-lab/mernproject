import axios from "axios";

const allowedDomains = "http://localhost:5001";

const api = axios.create({
    baseURL: allowedDomains,
    headers: {
        "Content-Type": "application/json"
    }
});

api.interceptors.request.use((config) => {
    const url = new URL(config.url, config.baseURL);

    if (url.origin !== allowedDomains) {
        throw new Error("Request to unallowed domain");
    }

    return config;
});

export default api;