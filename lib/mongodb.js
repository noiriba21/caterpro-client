import dns from "node:dns";
import { MongoClient } from "mongodb";

// Local DNS fix (same problem we had on the server)
if (!process.env.VERCEL) {
  dns.setServers(["8.8.8.8", "8.8.4.4"]);
}

const globalForMongo = globalThis;
const client =
  globalForMongo._caterproMongoClient ?? new MongoClient(process.env.MONGODB_URI);

if (!process.env.VERCEL) {
  globalForMongo._caterproMongoClient = client;
}

export { client };
export const db = client.db(process.env.DB_NAME);