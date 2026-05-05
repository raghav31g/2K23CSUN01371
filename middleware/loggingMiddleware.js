// middleware/loggingMiddleware.js
const Log = require('../utils/logger');

const loggingMiddleware = async (req, res, next) => {
    // Basic request logging
    await Log(
        "backend", 
        "info", 
        "middleware", 
        `Incoming ${req.method} request to ${req.url}`
    );

    res.on('finish', async () => {
        const level = res.statusCode >= 400 ? "error" : "info";
        await Log(
            "backend", 
            level, 
            "route", 
            `Response sent with status: ${res.statusCode}`
        );
    });

    next();
};

module.exports = loggingMiddleware;