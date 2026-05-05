const express = require('express');
const schedulerRoutes = require('./routes/scheduler');
const notificationRoutes = require('./routes/notifications');
const loggingMiddleware = require('./middleware/loggingMiddleware');

const app = express();
app.use(express.json());

// Mandatory Logging applied to all microservices
app.use(loggingMiddleware);

app.use('/vehicle-scheduling', schedulerRoutes);

app.use('/campus-notifications', notificationRoutes);

const PORT = 3000;
app.listen(PORT, () => {
    console.log(`Backend running on port ${PORT}`);
});