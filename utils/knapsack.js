const solveMaintenance = (maxHours, vehicles) => {
    const n = vehicles.length;
    const dp = Array.from({ length: n + 1 }, () => Array(maxHours + 1).fill(0));

    for (let i = 1; i <= n; i++) {
        const { Duration, Impact } = vehicles[i - 1];
        for (let w = 0; w <= maxHours; w++) {
            if (Duration <= w) {
                dp[i][w] = Math.max(dp[i - 1][w], dp[i - 1][w - Duration] + Impact);
            } else {
                dp[i][w] = dp[i - 1][w];
            }
        }
    }

    let res = dp[n][maxHours];
    let w = maxHours;
    const selectedVehicles = [];

    for (let i = n; i > 0 && res > 0; i--) {
        if (res !== dp[i - 1][w]) {
            selectedVehicles.push(vehicles[i - 1]);
            res -= vehicles[i - 1].Impact;
            w -= vehicles[i - 1].Duration;
        }
    }

    return {
        selectedVehicles,
        totalImpact: dp[n][maxHours],
        hoursConsumed: maxHours - w
    };
};

module.exports = { solveMaintenance };