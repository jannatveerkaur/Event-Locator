const Event = require("../models/Event");


const createEvent = async (req, res) => {

  const event = await Event.create({
    ...req.body,
    user: req.user
  });

  res.status(201).json({
    success: true,
    event
  });
};


const getEvents = async (req, res) => {

  const events = await Event.find();

  res.json({
    success: true,
    count: events.length,
    events
  });
};


const getSingleEvent = async (req, res) => {

  const event = await Event.findById(
    req.params.id
  );

  res.json({
    success: true,
    event
  });
};


const updateEvent = async (req, res) => {

  const event = await Event.findByIdAndUpdate(
    req.params.id,
    req.body,
    {
      new: true
    }
  );

  res.json({
    success: true,
    event
  });
};


const deleteEvent = async (req, res) => {

  await Event.findByIdAndDelete(
    req.params.id
  );

  res.json({
    success: true,
    message: "Event deleted"
  });
};


module.exports = {
  createEvent,
  getEvents,
  getSingleEvent,
  updateEvent,
  deleteEvent
};