
import {
    getAllListings,
    getListingById,
    addListing,
    updateListing,
    removeListing
} from "../models/listing.js";


export async function handleGetAll(req, res) {
    try {
        res.json(await getAllListings());
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
}


export async function handleGetOne(req, res) {
    try {
        const listing = await getListingById(req.params.id);

        if (!listing) {
            return res.status(404).json({ message: "Listing not found" });
        }

        res.json(listing);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
}

export async function handleCreate(req, res) {
    try {
        const data = req.body;

        const listing = await addListing(data);

        res.status(201).json(listing);
    } catch (error) {
        res.status(400).json({ message: error.message });
    }
}


export async function handleUpdate(req, res) {
    try {
        const data = req.body;

        const listing = await updateListing(req.params.id, data);

        if (!listing) {
            return res.status(404).json({ message: "Listing not found" });
        }

        res.json(listing);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
}


export async function handleDelete(req, res) {
    try {
        const listing = await removeListing(req.params.id);

        if (!listing) {
            return res.status(404).json({ message: "Listing not found" });
        }

        res.status(204).send();
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
}
