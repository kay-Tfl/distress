const express = require('express');
const cors = require('cors');
const AfricasTalking = require('africastalking');

// 1. Setup AT
const at = AfricasTalking({
    apiKey: 'YHFRXB-OC', // MUST be from the ORANGE dashboard
    username: 'sandbox'
});

const app = express();
app.use(cors());
app.use(express.json());

const sms = at.SMS;

app.post('/send-emergency-sms', async (req, res) => {
    // This WILL show up in your terminal now
    console.log("------------------------------------");
    console.log("🚨 SERVER RECEIVED A PANIC SIGNAL!");
    
    const { numbers, message } = req.body;

    try {
        const result = await sms.send({
            to: numbers,
            message: message,
            enque: true
        });
        console.log("✅ SUCCESS:", result);
        res.status(200).json({ success: true });
    } catch (err) {
        // This prints the EXACT reason for the 500 error
        console.log("❌ ERROR FROM AFRICA'S TALKING:");
        console.log(err); 
        res.status(500).json({ success: false, error: err.message });
    }
});

app.listen(3000, () => {
    console.log("🚀 SERVER RUNNING ON PORT 3000");
});