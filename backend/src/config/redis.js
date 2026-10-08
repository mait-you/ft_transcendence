/**
 * @fileoverview Shared Redis infrastructure for the backend.
 * Use redisClient for normal Redis commands.
 * Use createSocketRedisClients() when Socket.IO needs dedicated Pub/Sub connections.
 * Persistent application data remains in PostgreSQL.
 */

import { createClient } from "redis";

function addRedisEventListeners(client, name){

    client.on("error", (error) => {
        console.error(`[Redis:${name}] error:`, error.message);
    });

    client.on("reconnecting", () => {
        console.log(`[Redis:${name}] reconnecting...`);
    });

    client.on("ready", () => {
        console.log(`[Redis:${name}] ready`);
    });
}

function createRedisClient(name){

    const client = createClient({ url: process.env.REDIS_URL });

    addRedisEventListeners(client, name);

    return client;
}

const redisClient = createRedisClient("main");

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

function createSocketRedisClients() {

    const pubClient = createRedisClient("socket-Pub");
    
    const subClient = pubClient.duplicate();
    addRedisEventListeners(subClient, "socket-Sub");

    return { pubClient, subClient };
}

export { redisClient, connectRedis, createSocketRedisClients };