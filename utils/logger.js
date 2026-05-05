
const axios = require('axios');
require('dotenv').config();

const LOG_API_URL = "http://20.207.122.201/evaluation-service/logs";
const AUTH_TOKEN = process.env.AUTH_TOKEN;
const Log = async (stack, level, package, message) => {
    const payload = { stack, level, package, message };

    try {
        await axios.post(LOG_API_URL, payload, {
            headers: { 'Authorization': `Bearer ${AUTH_TOKEN}` }
        });
    } catch (error) {
        process.stderr.write(`Remote Logging Failed: ${error.message}\n`);
    }
};

module.exports = Log;