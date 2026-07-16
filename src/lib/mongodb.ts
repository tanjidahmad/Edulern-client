import { MongoClient } from "mongodb";
import dns from "node:dns";

dns.setServers(["8.8.8.8", "1.1.1.1"])

console.log("mongodb.ts loaded");

const uri = process.env.DATABASE_URL!;

const client = new MongoClient(uri);

await client.connect();

console.log("✅ MongoDB Connected");

export default client;


