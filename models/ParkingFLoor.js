import SpotType from "../enums/spotType.js";
import VehicleType from "../enums/vehicleType.js";
class ParkingFloor {
    constructor(floorID) {
        this.floorID = floorID
        this.freeSpots = new Map();
        this.occupiedSpots = new Map();

        // Initialize maps for each spot type
        for (const type of Object.values(SpotType)) {
            this.freeSpots.set(type, new Set());
            this.occupiedSpots.set(type, new Set());
        }
    }
    addSpot(parkingSpot) {
        this.freeSpots.get(parkingSpot.spotType).add(parkingSpot)
    }
    markSpotOccupied(parkingSpot) {
        this.freeSpots.get(parkingSpot.spotType).delete(parkingSpot);
        this.occupiedSpots.get(parkingSpot.spotType).add(parkingSpot);
    }
    markSpotFree(parkingSpot) {
        this.occupiedSpots.get(parkingSpot.spotType).delete(parkingSpot);
        this.freeSpots.get(parkingSpot.spotType).add(parkingSpot);
    }
    isFloorFullForVehicle(vehicleType) {
        const allowedSpotType = this.getAllowedSpotTypes(vehicleType);

        return this.freeSpots.get(allowedSpotType).size === 0;
    }

    getAllowedSpotTypes(vehicleType) {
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

export default ParkingFloor;