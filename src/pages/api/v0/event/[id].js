import { PrivateEmployeeController } from "../../../../be/framework/privateEmployeeController";
import EventService from "../../../../be/services/EventService";

class EventByIdController extends PrivateEmployeeController {
  constructor() {
    super();
    this.service = new EventService();
  }

  // GET EVENT BY ID
  get(req, res) {
    return this.service.getEventById(req, res);
  }

  // UPDATE EVENT
  patch(req, res) {
    return this.service.updateEvent(req, res);
  }
}

export default new EventByIdController().handler;