import express from 'express';
const app = express();

app.get("/", (req, res) => {
    res.send("This is the root route for the Express application.");
})

export default app;