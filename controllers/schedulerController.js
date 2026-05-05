const { getExternalData } = require('../services/apiService');
const { solveMaintenance } = require('../utils/knapsack');

const getSchedule = async (req, res, next) => {
    try {
        const { depotId } = req.params;
        const { depots, vehicles } = await getExternalData();

        const targetDepot = depots.find(d => d.ID == depotId);
        
        if (!targetDepot) {
            return res.status(404).json({ message: "Depot not found" });
        }
        const scheduleResults = solveMaintenance(targetDepot.MechanicHours, vehicles);

        res.status(200).json({
            depotID: targetDepot.ID,
            maxAvailableHours: targetDepot.MechanicHours,
            summary: {
                impactScore: scheduleResults.totalImpactScore,
                hoursUsed: scheduleResults.totalDurationSpent
            },
            scheduledVehicles: scheduleResults.selectedVehicles
        });

    } catch (error) {
        next(error); 
    }
};

module.exports = { getSchedule };