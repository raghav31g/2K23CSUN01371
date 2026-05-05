const axios = require('axios');
require('dotenv').config();

const API_BASE = "http://20.207.122.201/evaluation-service/notifications";
const AUTH_TOKEN = process.env.AUTH_TOKEN;

const getNotificationData = async () => {
    const config = { 
        headers: { 'Authorization': `Bearer ${AUTH_TOKEN}` } 
    };
    
    try {
        const response = await axios.get(API_BASE, config);
        return response.data.notifications; 
    } catch (error) {
        throw new Error(`Notification Service Error: ${error.response?.status || 500}`);
    }
};

module.exports = { getNotificationData };