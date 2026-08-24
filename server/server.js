import 'dotenv/config'
// use express 
import express from 'express';
const app = express();
import connectDB from "./config/db.js";

const PORT = process.env.PORT || 5000;


async function startServer() {
  await connectDB();
  app.listen(PORT, () => console.log(`Server running on port ${PORT}`));
}
startServer().catch((error) => {
  console.error("Startup failed", error);
  process.exit(1);
});
