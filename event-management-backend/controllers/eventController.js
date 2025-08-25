const Event = require("../models/Event");

// Create Event
exports.createEvent = async (req, res) => {
  const event = await Event.create({ ...req.body, createdBy: req.user._id });
  res.status(201).json(event);
};

// Get All Events
exports.getAllEvents = async (req, res) => {
  const events = await Event.find();
  res.json(events);
};

// Get Single Event
exports.getEventById = async (req, res) => {
  const event = await Event.findById(req.params.id);
  if (!event) return res.status(404).json({ message: "Event not found" });
  res.json(event);
};

// Update Event
exports.updateEvent = async (req, res) => {
  const event = await Event.findById(req.params.id);
  if (!event) return res.status(404).json({ message: "Event not found" });
  if (event.createdBy.toString() !== req.user._id.toString())
    return res.status(403).json({ message: "Not authorized" });

  Object.assign(event, req.body);
  await event.save();
  res.json(event);
};

// Delete Event
exports.deleteEvent = async (req, res) => {
  const event = await Event.findById(req.params.id);
  if (!event) return res.status(404).json({ message: "Event not found" });
  if (event.createdBy.toString() !== req.user._id.toString())
    return res.status(403).json({ message: "Not authorized" });

  await event.remove();
  res.json({ message: "Event deleted" });
};
