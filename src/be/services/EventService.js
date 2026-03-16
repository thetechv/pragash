import { Service } from "../framework/service";
import dbConnect from "../lib/mongodb";
import Event from "../models/Event";

class EventService extends Service {
  constructor() {
    super();
    dbConnect();
  }

  getId(req) {
    return req?.query?.id || req?.params?.id;
  }

  // CREATE EVENT
  async createEvent(req, res) {
    try {
      await dbConnect();
      const body = req.body || {};

      const requiredFields = ["title", "eventDate", "location"];

      for (const field of requiredFields) {
        if (!body[field]) {
          return res
            .status(400)
            .json({ success: false, message: `${field} is required` });
        }
      }

      const event = await Event.create(body);

      return res.status(201).json({
        success: true,
        data: event,
      });
    } catch (err) {
      console.error("createEvent error:", err);
      return res.status(500).json({
        success: false,
        message: err?.message || "Server error",
      });
    }
  }

  // GET ALL EVENTS
  async getAllEvents(req, res) {
    try {
      const events = await Event.find({})
        .sort({ eventDate: 1 }) // upcoming first
        .lean();

      return res.status(200).json({
        success: true,
        data: events,
      });
    } catch (err) {
      return res.status(500).json({
        success: false,
        message: err?.message || "Server error",
      });
    }
  }

  // GET EVENT BY ID
  async getEventById(req, res) {
    try {
      const id = this.getId(req);

      if (!id) {
        return res
          .status(400)
          .json({ success: false, message: "id is required" });
      }

      const event = await Event.findById(id).lean();

      if (!event) {
        return res
          .status(404)
          .json({ success: false, message: "Event not found" });
      }

      return res.status(200).json({
        success: true,
        data: event,
      });
    } catch (err) {
      return res.status(500).json({
        success: false,
        message: err?.message || "Server error",
      });
    }
  }

  // UPDATE EVENT
  async updateEvent(req, res) {
    try {
      const id = this.getId(req);
      const updates = req.body || {};

      if (!id) {
        return res
          .status(400)
          .json({ success: false, message: "id is required" });
      }

      const event = await Event.findByIdAndUpdate(id, updates, {
        new: true,
        runValidators: true,
      }).lean();

      if (!event) {
        return res
          .status(404)
          .json({ success: false, message: "Event not found" });
      }

      return res.status(200).json({
        success: true,
        data: event,
      });
    } catch (err) {
      return res.status(500).json({
        success: false,
        message: err?.message || "Server error",
      });
    }
  }
}

export default EventService;