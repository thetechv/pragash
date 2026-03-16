import { PrivateEmployeeController } from "../../../../be/framework/privateEmployeeController";
import EventService from "../../../../be/services/EventService";

class EventController extends PrivateEmployeeController {
  constructor() {
    super();
    this.service = new EventService();
  }

  // GET ALL EVENTS
  get(req, res) {
    return this.service.getAllEvents(req, res);
  }

  // CREATE EVENT
  post(req, res) {
    return this.service.createEvent(req, res);
  }
}

export default new EventController().handler;