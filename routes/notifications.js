const express = require('express');
const router = express.Router();
const { getNotificationData } = require('../services/notificationService');

// Stage 1: Display notifications to logged-in users
router.get('/', async (req, res, next) => {
    try {
        const notifications = await getNotificationData();
        
        // Return clear and consistent REST response
        res.status(200).json({
            status: "success",
            count: notifications.length,
            data: notifications
        });
    } catch (error) {
        next(error); // Triggers your Mandatory Logging Middleware
    }
});

module.exports = router;