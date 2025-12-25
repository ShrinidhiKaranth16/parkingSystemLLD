import SpotType from "../enums/spotType.js";

class ParkingSpot {
  constructor(spotId, floorId, spotType) {
    if (!Object.values(SpotType).includes(spotType)) {
      throw new Error(`Invalid spot type: ${spotType}`);
    }

    this.spotId = spotId;
    this.floorId = floorId;
    this.spotType = spotType;
    this.isOccupied = false;
  }

  occupy() {
    if (this.isOccupied) {
      throw new Error(`Spot ${this.spotId} is already occupied`);
    }
    this.isOccupied = true;
  }

  free() {
    if (!this.isOccupied) {
      throw new Error(`Spot ${this.spotId} is already free`);
    }
    this.isOccupied = false;
  }
}

export default ParkingSpot;
