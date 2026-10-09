import "dotenv/config";
import app from "./app.js";
import {initEventCronJob} from "./jobs/eventStatusJob.js"

const PORT: number = Number(process.env.PORT) || 3000;

app.listen(PORT, () => {
	console.log(`server is running in http://localhost:${PORT}`);
	initEventCronJob();
})