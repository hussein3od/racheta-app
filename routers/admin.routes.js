const express = require("express");
const router = express.Router();
const adminController = require("../controllers/admin.controller");

router.get("/", async (req, res) => {
  try {
    const admins = await adminController.getAllAdmins();
    res.json(admins);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

router.get("/:id", async (req, res) => {
  try {
    const { id } = req.params;
    const admin = await adminController.getAdminById(id);
    if (!admin) return res.status(404).json({ error: "Admin not found" });
    res.json(admin);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

router.post("/", async (req, res) => {
  try {
    const formData = req.body;
    const admin = await adminController.insertAdmin(formData);
    res.status(201).json(admin);
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
});

router.put("/:id", async (req, res) => {
  try {
    const { id } = req.params;
    const formData = req.body;
    const admin = await adminController.updateAdmin(id, formData);
    res.json(admin);
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
});

router.delete("/:id", async (req, res) => {
  try {
    const { id } = req.params;
    const admin = await adminController.deleteAdmin(id);
    res.json(admin);
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
});

module.exports = router;
