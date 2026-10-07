import "dotenv/config";
import app from "./src/app.js";
import {initEventCronJob} from "./src/jobs/eventStatusJob.js"
import { connectRedis } from "./src/config/redis.js";

const PORT = process.env.PORT || 3000;

async function startServer() {

	try {
		await connectRedis();
	
		app.listen(PORT, () => {
			console.log(`server is running in http://localhost:${PORT}`);
			initEventCronJob();
		});
	}
	catch (error) {
		console.log("failed to start the server:", error.message);
		process.exit(1);
	}

}

startServer();