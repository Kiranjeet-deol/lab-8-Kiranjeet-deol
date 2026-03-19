import express from "express";

const router = express.Router();

router.get("/about", (req, res) => res.render("pages/about"));
router.get("/contact", (req, res) => res.render("pages/contact"));

export default router;