import app from "./app.js";
import dotenv from "dotenv";

dotenv.config({
  path: "./.env",
});

const PORT = 3000 || process.env.PORT;

app.listen(PORT, () => {
  console.log(`Server is listening on http://localhost:${PORT}`);
});
