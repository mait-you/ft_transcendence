import express from "express";
import healthRouter from "./routes/health.js";

const app = express();

app.use(express.json());

app.use("/api/health", healthRouter);

app.get("/", (req, res) => {
	res.status(200).json( { status: "success", message: "hello world" } );
})

export default app;