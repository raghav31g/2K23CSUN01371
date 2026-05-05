const axios = require('axios');
require('dotenv').config();

const API_BASE = "http://20.207.122.201/evaluation-service";
const AUTH_TOKEN = process.env.AUTH_TOKEN;

/**
 * Service A: Fetches depots and vehicles for scheduling.
 */
const getExternalData = async () => {
    const config = { headers: { 'Authorization': `Bearer ${AUTH_TOKEN}` } };
    
    const [depotRes, vehicleRes] = await Promise.all([
        axios.get(`${API_BASE}/depots`, config),
        axios.get(`${API_BASE}/vehicles`, config)
    ]);

    return {
        depots: depotRes.data.depots,
        vehicles: vehicleRes.data.vehicles
    };
};

/**
 * Service B: Fetches campus notifications for students.
 */
const getNotifications = async () => {
    const config = { headers: { 'Authorization': `Bearer ${AUTH_TOKEN}` } };
    const response = await axios.get(`${API_BASE}/notifications`, config);
    return response.data.notifications;
};

module.exports = { getExternalData, getNotifications };