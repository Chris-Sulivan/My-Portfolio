const createCrudController = (Model, fields) => ({
  create: async (req, res) => {
    try {
      const data = Object.fromEntries(fields.map((field) => [field, req.body[field]]));
      return res.status(201).json(await Model.create(data));
    } catch (err) {
      return res.status(400).json({ error: err.message || "Could not save this item." });
    }
  },
  list: async (req, res) => {
    try {
      return res.json(await Model.find().sort({ createdAt: -1 }));
    } catch {
      return res.status(500).json({ error: "Could not load portfolio information." });
    }
  },
  update: async (req, res) => {
    try {
      const data = Object.fromEntries(
        fields.filter((field) => field in req.body).map((field) => [field, req.body[field]]),
      );
      const record = await Model.findByIdAndUpdate(req.params.id, data, {
        new: true,
        runValidators: true,
      });
      if (!record) return res.status(404).json({ error: "Item not found." });
      return res.json(record);
    } catch (err) {
      return res.status(400).json({ error: err.message || "Could not update this item." });
    }
  },
  remove: async (req, res) => {
    try {
      const record = await Model.findByIdAndDelete(req.params.id);
      if (!record) return res.status(404).json({ error: "Item not found." });
      return res.json({ message: "Item deleted." });
    } catch {
      return res.status(400).json({ error: "Could not delete this item." });
    }
  },
});

export default createCrudController;
