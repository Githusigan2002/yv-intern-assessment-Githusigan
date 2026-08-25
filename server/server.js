import 'dotenv/config'
import express from 'express';
import connectDB from "./src/config/db.js";

const app = express();

const PORT = process.env.PORT || 5000;

async function startServer() {
  await connectDB();
  app.listen(PORT, () => console.log(`Server running on port ${PORT}`));
}
startServer().catch((error) => {
  console.error("Startup failed", error);
  process.exit(1);
});
