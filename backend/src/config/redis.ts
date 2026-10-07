/**
 * @fileoverview Shared Redis infrastructure for the backend.
 * Use redisClient for normal Redis commands.
 * Use createSocketRedisClients() when Socket.IO needs dedicated Pub/Sub connections.
 * Persistent application data remains in PostgreSQL.
 */

import { createClient, RedisClientType } from "redis";

function addRedisEventListeners(client: RedisClientType, name: string): void{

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

function createRedisClient(name: string): RedisClientType {

    const client = createClient({ url: process.env.REDIS_URL });

    addRedisEventListeners(client, name);

    return client;
}

const redisClient = createRedisClient("main");

async function connectRedis(): Promise<void> {

    try {
        await redisClient.connect();
        console.log("[Redis] Connected");
    }
    catch (error: unknown){
        if (error instanceof Error)
            console.error("[Radis] initial connection failed:", error.message);
        throw error;
    }
}

function createSocketRedisClients(): {pubClient: RedisClientType, subClient: RedisClientType} {

    const pubClient = createRedisClient("socket-Pub");

    const subClient = pubClient.duplicate();
    addRedisEventListeners(subClient, "socket-Sub");

    return { pubClient, subClient };
}

export { redisClient, connectRedis, createSocketRedisClients };