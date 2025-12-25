import VehicleType from "../enums/vehicleType.js";
import SpotType from "../enums/spotType.js";

class SpotAllocationService {
  constructor(parkingLot) {
    this.parkingLot = parkingLot;
  }

  allocateSpot(vehicleType) {
    const requiredSpotType = this.getSpotTypeForVehicle(vehicleType);

    for (const floor of this.parkingLot.floors) {
      const freeSpotsOfType = floor.freeSpots.get(requiredSpotType);

      if (freeSpotsOfType.size > 0) {
        const spot = freeSpotsOfType.values().next().value;

        floor.markSpotOccupied(spot);
        spot.occupy();

        return spot;
      }
    }

    throw new Error(`No available ${requiredSpotType} spots`);
  }

  releaseSpot(spot) {
    const floor = this.parkingLot.floors.find(
      (f) => f.floorID === spot.floorId // ✅ now matches
    );

    spot.free();
    floor.markSpotFree(spot);
  }

  getSpotTypeForVehicle(vehicleType) {
    switch (vehicleType) {
      case VehicleType.MOTORCYCLE:
        return SpotType.SMALL;
      case VehicleType.CAR:
        return SpotType.MEDIUM;
      case VehicleType.BUS:
        return SpotType.LARGE;
      default:
        throw new Error(`Invalid vehicle type: ${vehicleType}`);
    }
  }
}

export default SpotAllocationService;
