import mongodb from "mongodb";
const { MongoClient } = mongodb;

const connectionString = process.env.ATLAS_URI || "";

const client = new MongoClient(connectionString);

let conn;

try {
  conn = await client.connect();
  console.log("✅ Connected to MongoDB Atlas");
} catch (e) {
  console.error("❌ Could not connect to MongoDB Atlas:", e);
}

const db = conn ? conn.db("sample_training") : null;

export default db;

