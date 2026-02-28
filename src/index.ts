import express, { Express } from "express";
import path from "path";

const app: Express = express();
const PORT = 3000;

// Serve static files from public directory
app.use(express.static(path.join(__dirname, "../public")));

// Route for home page
app.get("/", (req, res) => {
    res.sendFile(path.join(__dirname, "../public/index.html"));
});

app.listen(PORT, () => {
    console.log(`✨ Server is running at http://localhost:${PORT}`);
    console.log(`Press Ctrl+C to stop the server`);
});

