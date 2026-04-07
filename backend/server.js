const express = require("express");
const cors = require("cors");
const axios = require("axios");

const app = express(); // ✅ PEHLE APP BANAYA

app.use(cors()); // ✅ PHIR CORS LAGAYA

const PORT = 5000;
const API_KEY = "3fc628a5c44ef99c7d817c59e2764c84";

// ✅ ROUTE
app.get("/weather", async (req, res) => {
    const city = req.query.city;

    try {
        const response = await axios.get(
            `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${API_KEY}&units=metric`
        );

        res.json({
            city: response.data.name,
            temp: response.data.main.temp,
            weather: response.data.weather[0].description,
        });

    } catch (err) {
        console.log(err.response?.data);
        res.status(500).json({ error: "City not found" });
    }
});

// ✅ SERVER START
app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
});