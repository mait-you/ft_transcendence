import express from "express";
import healthRouter from "./routes/health.js";
import categoryRouter from "./routes/categoryRoutes.js";
import usersRouter from "./routes/userRoutes.js";

const app = express();

app.use(express.json());

app.use("/api/health", healthRouter);
app.use("/api/categories", categoryRouter);
app.use("/api/users", usersRouter);

app.get("/", (req, res) => {
	res.status(200).json( { status: "success", message: "hello world" } );
})

export default app;