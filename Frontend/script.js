document.getElementById("predictionForm").addEventListener("submit", async function (event) {
    event.preventDefault();

    // Collecting input values from the form
    const moduleTemp = parseFloat(document.getElementById("moduleTemp").value);
    const ambTemp = parseFloat(document.getElementById("ambTemp").value);
    const windSpeed = parseFloat(document.getElementById("windSpeed").value);
    const irradiance = parseFloat(document.getElementById("irradiance").value);
    const dcCurrent = parseFloat(document.getElementById("dcCurrent").value);

    // Data to be sent to the backend
    const requestData = { moduleTemp, ambTemp, windSpeed, irradiance, dcCurrent };

    try {
        //  a POST request to the backend API
        const response = await fetch("http://localhost:5000/api/predict-power", {
            method: "POST",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify(requestData)
        });

        // If the response is OK, parse the JSON result
        const result = await response.json();

        // Show the predicted power
        const predictedPower = result.power || "Error calculating power";
        document.getElementById("predictedPower").innerText = predictedPower;
        document.getElementById("predictionResult").style.display = "block";
    } catch (error) {
        console.error("Error predicting power:", error);
    }
});

//graph Load Chart.js library dynamically
const script = document.createElement("script");
script.src = "https://cdn.jsdelivr.net/npm/chart.js";
document.head.appendChild(script);

// Store power generation data
const powerData = [];
const labels = [];

document.getElementById("predictionForm").addEventListener("submit", async function (event) {
    event.preventDefault();

    const moduleTemp = parseFloat(document.getElementById("moduleTemp").value);
    const ambTemp = parseFloat(document.getElementById("ambTemp").value);
    const windSpeed = parseFloat(document.getElementById("windSpeed").value);
    const irradiance = parseFloat(document.getElementById("irradiance").value);
    const dcCurrent = parseFloat(document.getElementById("dcCurrent").value);

    const requestData = { moduleTemp, ambTemp, windSpeed, irradiance, dcCurrent };

    try {
        const response = await fetch("http://localhost:5000/api/predict-power", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify(requestData)
        });

        const result = await response.json();
        const predictedPower = result.power || "Error";

        // Update UI
        document.getElementById("predictedPower").innerText = predictedPower;
        document.getElementById("predictionResult").style.display = "block";

        // Store data for the bar chart
        labels.push(new Date().toLocaleTimeString());
        powerData.push(predictedPower);

        // Update the Bar Chart
        updateBarChart();
    } catch (error) {
        console.error("Error predicting power:", error);
    }
});

// Initialize Bar Chart
let powerBarChart;
function updateBarChart() {
    if (!powerBarChart) {
        const ctx = document.getElementById("powerBarChart").getContext("2d");
        powerBarChart = new Chart(ctx, {
            type: "bar",
            data: {
                labels: labels,
                datasets: [{
                    label: "Power Generated (Watts)",
                    data: powerData,
                    backgroundColor: "rgba(40, 167, 69, 0.7)", // Green bars
                    borderColor: "#28a745",
                    borderWidth: 1
                }]
            },
            options: {
                responsive: true,
                scales: {
                    x: { title: { display: true, text: "Time" } },
                    y: { title: { display: true, text: "Power (W)" } }
                }
            }
        });
    } else {
        powerBarChart.update();
    }
}