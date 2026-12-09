import rateLimit from "express-rate-limit";

const aiLimiter = rateLimit({
    windowMs: 60 * 1000,
    limit: 10,

    keyGenerator: (req) => req.user._id.toString(),

    standardHeaders: true,
    legacyHeaders: false,

    message: {
        message: "Request limit exceeded. Try again later."
    }
});

export default aiLimiter;