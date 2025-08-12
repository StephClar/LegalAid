const express = require("express");
const cors = require("cors");

const app = express();
app.use(cors());
app.use(express.json());

// Function to detect case type from user input
function detectCaseType(message) {
    const lowerMsg = message.toLowerCase();

    if (lowerMsg.includes("rental") || lowerMsg.includes("deposit")) {
        return "Rental Deposit Dispute";
    }
    if (lowerMsg.includes("harass") || lowerMsg.includes("workplace") || lowerMsg.includes("office")) {
        return "Workplace Harassment";
    }
    if (lowerMsg.includes("refund") || lowerMsg.includes("product") || lowerMsg.includes("service")) {
        return "Consumer Complaint";
    }
    if (lowerMsg.includes("traffic") || lowerMsg.includes("fine") || lowerMsg.includes("challan")) {
        return "Traffic Fine Dispute";
    }
    if (lowerMsg.includes("cyber") || lowerMsg.includes("fraud") || lowerMsg.includes("scam") || lowerMsg.includes("hacked")) {
        return "Cybercrime / Online Fraud";
    }
    if (lowerMsg.includes("property") || lowerMsg.includes("land") || lowerMsg.includes("ownership")) {
        return "Property Ownership Dispute";
    }

    return "Unknown / General Legal Query";
}

// API route
app.post("/detect-case", (req, res) => {
    const userMessage = req.body.message || "";
    const caseType = detectCaseType(userMessage);
    res.json({ caseType });
});

// Start server
app.listen(5000, () => {
    console.log("✅ Backend running on port 5000");
});
