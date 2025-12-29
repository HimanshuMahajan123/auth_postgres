import app from "./app.js";
import dotenv from "dotenv";
import { pool, testDB } from "./db/index.js";

dotenv.config({
  path: "./.env",
});

const port = process.env.PORT || 3000;
console.log(port);

const startServer = async () => {
  try {
    await testDB();
    app.listen(port, () => {
      console.log(`Server is listening on http://localhost:${port}`);
    });
  } catch (error) {
    console.log("Something went wrong while connecting to the database");
    process.exit(1);
  }
};

startServer();
