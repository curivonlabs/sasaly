import express, { Request, Response } from "express";

const app = express();
const PORT = process.env.PORT || 3000;

// Middleware
app.use(express.json());

// Routes
app.get("/", ($req: Request, res: Response) => {
  res.send("Hello from Express + TypeScript!");
});

app.get("/api/health", (_req: Request, res: Response) => {
  res.json({
    status: "success",
    message: "Server is running",
  });
});

// Start server
app.listen(PORT, () => {
  console.log(`Server running at http://localhost:${PORT}`);
});
