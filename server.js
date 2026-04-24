const express = require("express");
const app = express();

app.use(express.json());

app.get("/", (req, res) => {
res.send("Backend is running 🚀");
});
 app.post("/save", (req, res) => {
    console.log("received data:" , req.body);
    res.send("Data saved");
});

app.listen(3000, () => {
console.log("Server running on port 3000");
});
