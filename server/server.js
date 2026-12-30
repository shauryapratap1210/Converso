import express from "express";
import "dotenv/config";
import cors from "cors";
import http from "http";
import { connectDB } from "./lib/db.js";

import dns from 'dns';
dns.setServers(['8.8.8.8', '8.8.4.4']);



// Create Express app and HTTP Server
const app = express();
const server = http.createServer(app)

// Middleware Setup
app.use(express.json({ limit: "4mb" }));
app.use(cors());

// MongoDB connect
await connectDB();

app.use("/api/status", (req, res) => res.send("Server is live"));
const PORT = process.env.PORT || 5000;

server.listen(PORT, () => console.log("Server is running on port : " + PORT));
