import { app } from "./app.js";
import { connectDatabase } from "./db.js";

const port = Number(process.env.PORT ?? 3000);

await connectDatabase();
console.log("Connected to MongoDB");

app.listen(port, (error) => {
  if (error) throw error;
  console.log(`Server listening on port ${port}`);
});
