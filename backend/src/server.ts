import "dotenv/config";
import app from "./app.js";
import {initEventCronJob} from "./jobs/eventStatusJob.js"
import { connectRedis } from "./config/redis.js";

const PORT: number = Number(process.env.PORT) || 3000;

async function startServer() {

	try {
		await connectRedis();
	
		app.listen(PORT, () => {
			console.log(`server is running in http://localhost:${PORT}`);
			initEventCronJob();
		});
	}
	catch (error: unknown) {
		if (error instanceof Error)
			console.log("failed to start the server:", error.message);
		process.exit(1);
	}

}

startServer();