import ParkingTicket from "../models/ParkingTIcket.js";
import Vehicle from "../models/Vehicle.js";

class ParkingService {
  constructor(parkingLot, spotAllocationService, pricingService) {
    this.parkingLot = parkingLot;
    this.spotAllocationService = spotAllocationService;
    this.pricingService = pricingService;
  }

  parkVehicle(vehicleNumber, vehicleType) {
    const vehicle = new Vehicle(vehicleNumber, vehicleType);

    const spot = this.spotAllocationService.allocateSpot(vehicle.vehicleType);

    const ticketId = `TICKET-${Date.now()}-${Math.random()}`;
    const entryTime = Date.now();

    const ticket = new ParkingTicket(
      ticketId,
      vehicle.vehicleNumber,
      vehicle.vehicleType,
      spot.spotId,
      entryTime
    );

    this.parkingLot.activeTickets.set(ticketId, ticket);

    return {
      ticketId,
      spotId: spot.spotId,
      floorId: spot.floorId,
    };
  }

  unparkVehicle(ticketId) {
    const ticket = this.parkingLot.activeTickets.get(ticketId);

    if (!ticket) {
      throw new Error(`Invalid or already closed ticket: ${ticketId}`);
    }

    const exitTime = Date.now();

    const fee = this.pricingService.calculateFee(
      ticket.vehicleType,
      ticket.entryTime,
      exitTime
    );

    ticket.closeTicket(exitTime, fee);

    const spot = this.findSpotById(ticket.spotId);
    this.spotAllocationService.releaseSpot(spot);

    this.parkingLot.activeTickets.delete(ticketId);

    return {
      ticketId,
      fee,
      durationInMs: exitTime - ticket.entryTime,
    };
  }

  findSpotById(spotId) {
    for (const floor of this.parkingLot.floors) {
      for (const spots of floor.occupiedSpots.values()) {
        for (const spot of spots) {
          if (spot.spotId === spotId) {
            return spot;
          }
        }
      }
    }
    throw new Error(`Spot not found: ${spotId}`);
  }
}

export default ParkingService;
