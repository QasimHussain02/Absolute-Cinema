import express from "express";
import cors from "cors";
import { prisma } from "./lib/prisma.js";
const app = express();

// Middleware
app.use(cors());
app.use(express.json());

// Test route
app.get("/test-backend", (req, res) => {
  res.json({
    message: "Backend working successfully",
  });
});

app.get("/db-test", async (req, res) => {
  try {
    const users = await prisma.user.findMany();
    res.json({
      success: true,
      message: "Data retrieved successfully",
      totalUsers: users.length,
      users,
    });
  } catch (error) {
    console.error(error);
    res.status(500).json({ success: false, error: "Failed to fetch users" });
  }
});

app.post("/test-db/create", async (req, res) => {
  try {
    const user = await prisma.user.create({
      data: {
        name: "Ali",
        email: "ali@example.com",
        passwordHash: "TEMPORARY_TEST_VALUE",
      },
    });

    res.status(201).json({
      success: true,
      message: "User created successfully",
      user,
    });
  } catch (error) {
    console.error("User creation failed:", error);

    res.status(500).json({
      success: false,
      message: "User creation failed",
    });
  }
});

app.get("/test-db/user", async (req, res) => {
  try {
    const user = await prisma.user.findUnique({
      where: {
        email: "ali@example.com",
      },
    });

    if (!user) {
      return res.status(404).json({
        success: false,
        message: "User not found",
      });
    }

    res.json({
      success: true,
      message: "User found successfully",
      user,
    });
  } catch (error) {
    console.error("User lookup failed:", error);

    res.status(500).json({
      success: false,
      message: "Database query failed",
    });
  }
});

export default app;
