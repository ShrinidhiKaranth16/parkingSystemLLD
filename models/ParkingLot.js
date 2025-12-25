class ParkingLot {
  constructor(floors = []) {
    this.floors = floors;
    this.activeTickets = new Map();
  }

  addFloor(parkingFloor) {
    this.floors.push(parkingFloor);
  }

  addActiveTicket(ticket) {
    this.activeTickets.set(ticket.ticketId, ticket);
  }

  removeActiveTicket(ticketId) {
    this.activeTickets.delete(ticketId);
  }

  getActiveTicket(ticketId) {
    return this.activeTickets.get(ticketId);
  }
}

export default ParkingLot;
