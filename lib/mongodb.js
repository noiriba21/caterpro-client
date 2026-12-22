import dns from "node:dns";
import { MongoClient } from "mongodb";

// Local DNS fix (not needed on Vercel)
if (!process.env.VERCEL) {
  dns.setServers(["8.8.8.8", "8.8.4.4"]);
}

const uri = process.env.MONGODB_URI;
if (!uri) {
  throw new Error("MONGODB_URI is missing in environment variables");
}

const g = globalThis;

// Create the client and connect ONCE, then reuse it everywhere
if (!g._caterproMongo) {
  const client = new MongoClient(uri, { serverSelectionTimeoutMS: 15000 });
  g._caterproMongo = {
    client,
    ready: client.connect().catch((err) => {
      g._caterproMongo = undefined; // allow a fresh retry next time
      throw err;
    }),
  };
}

const { client, ready } = g._caterproMongo;

// Wait for the connection here, so any real error shows up clearly
await ready;

export { client };
export const db = client.db(process.env.DB_NAME);