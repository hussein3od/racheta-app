const express = require("express");
const router = express.Router();
const visitController = require("../controllers/visit.controller");

router.get("/", async (req, res) => {
  try {
    const visits = await visitController.getAllVisits();
    res.json(visits);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

router.get("/:id", async (req, res) => {
  try {
    const { id } = req.params;
    const visit = await visitController.getVisitById(id);
    if (!visit) return res.status(404).json({ error: "Visit not found" });
    res.json(visit);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

router.post("/", async (req, res) => {
  try {
    const formData = req.body;
    const visit = await visitController.insertVisit(formData);
    res.status(201).json(visit);
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
});

router.put("/:id", async (req, res) => {
  try {
    const { id } = req.params;
    const formData = req.body;
    const visit = await visitController.updateVisit(id, formData);
    res.json(visit);
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
});

router.delete("/:id", async (req, res) => {
  try {
    const { id } = req.params;
    const visit = await visitController.deleteVisit(id);
    res.json(visit);
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
});

module.exports = router;
