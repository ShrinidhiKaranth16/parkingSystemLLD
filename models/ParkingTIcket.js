import TicketStatus from "../enums/ticketStatus.js";
import VehicleType from "../enums/vehicleType.js";

class ParkingTicket {
  constructor(ticketId, vehicleNumber, vehicleType, spotId, entryTime) {
    if (!Object.values(VehicleType).includes(vehicleType)) {
      throw new Error(`Invalid vehicle type: ${vehicleType}`);
    }

    this.ticketId = ticketId;
    this.vehicleNumber = vehicleNumber;
    this.vehicleType = vehicleType;
    this.spotId = spotId;
    this.entryTime = entryTime;

    this.exitTime = null;
    this.fee = null;
    this.status = TicketStatus.ACTIVE;
  }

  closeTicket(exitTime, fee) {
    if (this.status === TicketStatus.CLOSED) {
      throw new Error(`Ticket ${this.ticketId} is already closed`);
    }

    this.exitTime = exitTime;
    this.fee = fee;
    this.status = TicketStatus.CLOSED;
  }
}

export default ParkingTicket;
