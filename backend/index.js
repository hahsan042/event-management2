// backend/server.js
const express = require("express");
const cors = require("cors");
const { MongoClient, ServerApiVersion, ObjectId } = require("mongodb");
require("dotenv").config();

const app = express();
const port = process.env.PORT || 5000;

// Middleware
app.use(cors({
  origin: [
    "http://localhost:3000", // dev frontend
    "https://event-management-zvc1.vercel.app" // deployed frontend
  ],
  credentials: true // যদি cookie পাঠাতে চান
}));
app.use(express.json());

// ---------------------- MongoDB Setup ---------------------- //
const client = new MongoClient(process.env.URI, {
  serverApi: { version: ServerApiVersion.v1 },
});

let db, eventsCollection, bookingsCollection;

async function connectDB() {
  try {
    await client.connect();
    db = client.db("eventmanagement");
    eventsCollection = db.collection("event"); // keep same name
    bookingsCollection = db.collection("bookings"); // keep same name
    console.log("✅ Connected to MongoDB!");
  } catch (err) {
    console.error("❌ MongoDB connection error:", err);
  }
}
connectDB();

// ---------------------- EVENT ROUTES ---------------------- //

// Get all events
app.get("/api/events", async (req, res) => {
  try {
    const events = await eventsCollection.find({}).sort({ date: 1 }).toArray();
    res.json(events);
  } catch (err) {
    res.status(500).json({ message: "Server error" });
  }
});

// Get single event
app.get("/api/events/:id", async (req, res) => {
  try {
    if (!ObjectId.isValid(req.params.id))
      return res.status(400).json({ message: "Invalid event ID" });

    const event = await eventsCollection.findOne({ _id: new ObjectId(req.params.id) });
    if (!event) return res.status(404).json({ message: "Event not found" });
    res.json(event);
  } catch (err) {
    res.status(500).json({ message: "Server error" });
  }
});

// Add new event
// Add new event
app.post("/api/events", async (req, res) => {
  try {
    const { userId, title, description, date, location, price, image, time, parents, type, status } = req.body;

    if (!title || !description || !date || !location)
      return res.status(400).json({ message: "Required fields missing" });

    const newEvent = {
      userId: userId || null, // ✅ Save userId here
      title,
      description,
      date: new Date(date),
      time: time || "",
      location,
      price: price || 0,
      image: image || "",
      parents: parents || {},
      type: type || "birth",
      status: status || "completed",
      createdAt: new Date(),
    };

    const result = await eventsCollection.insertOne(newEvent);
    res.status(201).json({ message: "Event created", eventId: result.insertedId });
  } catch (err) {
    res.status(500).json({ message: "Server error" });
  }
});

// Update existing event
app.put("/api/events/:id", async (req, res) => {
  try {
    if (!ObjectId.isValid(req.params.id))
      return res.status(400).json({ message: "Invalid event ID" });

    const updatedEvent = req.body;
    const result = await eventsCollection.updateOne(
      { _id: new ObjectId(req.params.id) },
      { $set: updatedEvent }
    );

    if (result.matchedCount === 0)
      return res.status(404).json({ message: "Event not found" });

    res.json({ message: "Event updated successfully" });
  } catch (err) {
    res.status(500).json({ message: "Server error" });
  }
});

// Delete event
app.delete("/api/events/:id", async (req, res) => {
  try {
    if (!ObjectId.isValid(req.params.id))
      return res.status(400).json({ message: "Invalid event ID" });

    const result = await eventsCollection.deleteOne({ _id: new ObjectId(req.params.id) });
    if (result.deletedCount === 0)
      return res.status(404).json({ message: "Event not found" });

    res.json({ message: "Event deleted successfully" });
  } catch (err) {
    res.status(500).json({ message: "Server error" });
  }
});
// Get events for a specific user
app.get("/api/events/user/:userId", async (req, res) => {
  try {
    const events = await eventsCollection
      .find({ userId: req.params.userId })
      .sort({ date: 1 })
      .toArray();
    res.json(events);
  } catch (err) {
    res.status(500).json({ message: "Server error" });
  }
});

// ---------------------- RUN SERVER ---------------------- //
app.listen(port, () => console.log(`🚀 Backend running on http://localhost:${port}`));
