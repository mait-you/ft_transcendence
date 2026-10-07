import { createClient } from "redis";

const redisClient = createClient({
    url: process.env.REDIS_URL,
});

redisClient.on("error", (error) => {
    console.error("[Redis] error:", error.message);
});

redisClient.on("reconnecting", () => {
    console.log("[Redis] reconnecting...");
});

redisClient.on("ready", () => {
    console.log("[Redis] ready");
});

async function connectRedis() {
    
    try {
        await redisClient.connect();
        console.log("[Redis] Connected");
    }
    catch (error){
        console.error("[Radis] initial connection failed:", error.message);
        throw error;
    }
}

export { redisClient, connectRedis };