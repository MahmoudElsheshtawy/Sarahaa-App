import { createClient } from "redis";
import { REDIS_URL } from "../common/index.js";
export const redisClient = createClient({
  url: process.env.REDIS_URL,
});
export const connectRedis = async () => {
  redisClient
    .connect()
    .then(() => {
      console.log("connect redis DB");
    })
    .catch((error) => {
      console.log("redis fail to connect", error);
    });
};
