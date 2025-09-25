const papersContainer = document.getElementById("papers");
const statusText = document.getElementById("status");
const weightText = document.getElementById("weight");

// Hero Section Elements
const fillCircle = document.getElementById("fill-circle");
const heroFillPercent = document.getElementById("hero-fill-percent");
const circleCircumference = 2 * Math.PI * 52; // 2 * PI * r (r=52)
fillCircle.style.strokeDasharray = circleCircumference; // Set the total circumference

// Dashboard Card Elements
const progressBarFill = document.getElementById("progress-bar-fill");
const statusCard = document.getElementById("status-card");
const weightCard = document.getElementById("weight-card");
const hardwareCard = document.querySelector(".hardware-card"); // Select the hardware card

const toast = document.getElementById("toast");
let fillPercent = 0;
const totalPapers = 60; // max pieces

// Chart.js setup
const ctx = document.getElementById("fillChart").getContext("2d");
const fillChart = new Chart(ctx, {
    type: "bar",
    data: {
        labels: ["Fill Level"],
        datasets: [{
            label: "Bin Fill (%)",
            data: [0],
            backgroundColor: ["#27ae60"],
            borderRadius: 5
        }]
    },
    options: {
        responsive: true,
        scales: {
            y: {
                beginAtZero: true,
                max: 100
            }
        },
        plugins: {
            legend: {
                display: false
            }
        }
    }
});

// Helper function to get color based on fill level
function getFillColor(percent) {
    if (percent >= 90) return "#e74c3c"; // Red for almost full
    if (percent >= 50) return "#f39c12"; // Yellow/Orange for medium
    return "#2ecc71"; // Green for low
}

// Function to update the circular progress bar
function setProgressCircle(percent, color) {
    const offset = circleCircumference - (percent / 100) * circleCircumference;
    fillCircle.style.strokeDashoffset = offset;
    fillCircle.style.stroke = color;
    heroFillPercent.textContent = `${percent}%`;
}


// Core update loop
function slowlyFill() {
    if (fillPercent < 100) {
        fillPercent += 2;
        if (fillPercent > 100) fillPercent = 100;

        const currentWeight = (fillPercent * 0.1).toFixed(1);
        const fillColor = getFillColor(fillPercent);

        // --- Hero Section Updates ---
        updatePapers();
        statusText.textContent = fillPercent < 50 ? "🟢 Low" : fillPercent < 90 ? "🟠 Medium" : "🔴 Full";
        weightText.textContent = `⚖ ${currentWeight} kg`;
        
        // NEW: Update Circular Progress Bar
        setProgressCircle(fillPercent, fillColor);


        // --- Dashboard Card Updates ---
        // 1. Fill Level Card (Bar Progress)
        progressBarFill.style.height = `${fillPercent}%`;
        progressBarFill.style.backgroundColor = fillColor;
        statusCard.textContent = `${fillPercent}%`;
        
        // 2. Weight Card
        weightCard.textContent = `${currentWeight} kg`;

        // 3. Chart Update
        fillChart.data.datasets[0].data[0] = fillPercent;
        fillChart.data.datasets[0].backgroundColor[0] = fillColor;
        fillChart.update();

        // --- Toast Notification ---
        if (fillPercent >= 90) {
            toast.classList.remove("hidden");
            toast.style.backgroundColor = getFillColor(100); 
            setTimeout(() => toast.classList.add("hidden"), 4000);
        }

    } else {
        // Reset Logic
        fillPercent = 0;
        papersContainer.innerHTML = "";
    }
}

// Update pieces according to fillPercent (Unchanged)
function updatePapers() {
    papersContainer.innerHTML = "";
    const piecesToShow = Math.round((fillPercent / 100) * totalPapers);
    for (let i = 0; i < piecesToShow; i++) {
        const types = ["square", "circle", "rect"];
        const type = types[Math.floor(Math.random() * types.length)];
        addPaper(type);
    }
}

// Add one waste piece (Unchanged)
function addPaper(type) {
    const paper = document.createElement("div");
    paper.classList.add("paper", type);
    papersContainer.appendChild(paper);
}


// Initial update on load
document.addEventListener('DOMContentLoaded', () => {
    // Force one run to initialize all elements visually
    // The setInterval will immediately run this again, so we can let it handle the first value
});

setInterval(slowlyFill, 1000);