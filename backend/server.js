import express from "express";
import cors from "cors";
import { supabase } from "./supabase.js";

const app = express();

app.use(cors());
app.use(express.json());


// Health Check API
app.get("/api/health", (req, res) => {
  res.json({
    status: "OK",
    message: "Backend is working"
  });
});


// Get all providers from Supabase
app.get("/api/providers", async (req, res) => {

  try {

    const { data, error } = await supabase
      .from("providers")
      .select("*");

    if (error) {
      return res.status(500).json({
        error: error.message
      });
    }

    res.json(data);

  } catch (err) {

    res.status(500).json({
      error: err.message
    });

  }

});


// Get all services
app.get("/api/services", async (req, res) => {

  try {

    const { data, error } = await supabase
      .from("services")
      .select("*");

    if (error) {
      return res.status(500).json({
        error: error.message
      });
    }

    res.json(data);

  } catch (err) {

    res.status(500).json({
      error: err.message
    });

  }

});


// Get all vehicles
app.get("/api/vehicles", async (req, res) => {

  try {

    const { data, error } = await supabase
      .from("vehicles")
      .select("*");

    if (error) {
      return res.status(500).json({
        error: error.message
      });
    }

    res.json(data);

  } catch (err) {

    res.status(500).json({
      error: err.message
    });

  }

});


// Get all appointments
app.get("/api/appointments", async (req, res) => {

  try {

    const { data, error } = await supabase
      .from("appointments")
      .select("*");

    if (error) {
      return res.status(500).json({
        error: error.message
      });
    }

    res.json(data);

  } catch (err) {

    res.status(500).json({
      error: err.message
    });

  }

});


// Server Port
const PORT = 5002;


app.listen(PORT, () => {
  console.log(`Backend running on http://localhost:${PORT}`);
});