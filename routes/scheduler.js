const express = require('express');
const router = express.Router();
const { getExternalData } = require('../services/apiService');
const { solveMaintenance } = require('../utils/knapsack');

router.post('/:depotId', async (req, res, next) => {
    try {
        const { depots, vehicles } = await getExternalData();
        
        const depot = depots.find(d => d.ID == req.params.depotId);
        if (!depot) return res.status(404).json({ error: "Depot ID not found" });

        const result = solveMaintenance(depot.MechanicHours, vehicles);

        res.json({
            depotID: depot.ID,
            availableHours: depot.MechanicHours,
            ...result
        });
    } catch (error) {
        // Pass error to the global handler/middleware
        next(error); 
    }
});

module.exports = router;