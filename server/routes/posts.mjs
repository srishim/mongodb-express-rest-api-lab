import express from "express";
import db from "../db/conn.mjs";
import pkg from 'mongodb';
const { ObjectId } = pkg;

const router = express.Router();

// GET: list 50 posts
router.get("/", async (req, res) => {
  try {
    const collection = db.collection("posts");
    const results = await collection.find({}).limit(50).toArray();
    res.status(200).send(results);
  } catch (e) {
    console.error(e);
    res.status(500).send("Error fetching posts");
  }
});

// GET: latest 3 posts
router.get("/latest", async (req, res) => {
  try {
    const collection = db.collection("posts");
    const results = await collection
      .aggregate([
        { $project: { author: 1, title: 1, tags: 1, date: 1 } },
        { $sort: { date: -1 } },
        { $limit: 3 }
      ])
      .toArray();

    res.status(200).send(results);
  } catch (e) {
    console.error(e);
    res.status(500).send("Error fetching latest posts");
  }
});

// GET: single post by id
router.get("/:id", async (req, res) => {
  try {
    const collection = db.collection("posts");
    const query = { _id: new ObjectId(req.params.id) };
    const result = await collection.findOne(query);

    if (!result) {
      return res.status(404).send("Not found");
    }

    res.status(200).send(result);
  } catch (e) {
    console.error(e);
    res.status(500).send("Error fetching post");
  }
});

// POST: create new post
router.post("/", async (req, res) => {
  try {
    const collection = db.collection("posts");
    const newDocument = { ...req.body, date: new Date() };
    const result = await collection.insertOne(newDocument);
    res.status(201).send(result);
  } catch (e) {
    console.error(e);
    res.status(500).send("Error creating post");
  }
});

// PUT (or PATCH): update post fields
router.put("/:id", async (req, res) => {
  try {
    const collection = db.collection("posts");
    const query = { _id: new ObjectId(req.params.id) };

    const updates = {
      $set: req.body
    };

    const result = await collection.updateOne(query, updates);
    res.status(200).send(result);
  } catch (e) {
    console.error(e);
    res.status(500).send("Error updating post");
  }
});

// DELETE: delete a post
router.delete("/:id", async (req, res) => {
  try {
    const collection = db.collection("posts");
    const query = { _id: new ObjectId(req.params.id) };
    const result = await collection.deleteOne(query);
    res.status(200).send(result);
  } catch (e) {
    console.error(e);
    res.status(500).send("Error deleting post");
  }
});

export default router;
