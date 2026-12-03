
import express from "express";

import {
    handleGetAll,
    handleGetOne,
    handleCreate,
    handleUpdate,
    handleDelete
} from "../controllers/listingController.js";

const router = express.Router();

// GET all listings
router.get("/", handleGetAll);

// GET one listing
router.get("/:id", handleGetOne);

// CREATE listing
router.post("/", handleCreate);

// UPDATE listing
router.put("/:id", handleUpdate);

// DELETE listing
router.delete("/:id", handleDelete);

export default router;
