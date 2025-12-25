import ParkingLot from "./models/ParkingLot.js";
import ParkingFloor from "./models/ParkingFLoor.js";
import ParkingSpot from "./models/parkingSpot.js";

import SpotAllocationService from "./services/SpotAllocationService.js";
import PricingService from "./services/PricingService.js";
import ParkingService from "./services/ParkingService.js";

import SpotType from "./enums/spotType.js";
import VehicleType from "./enums/vehicleType.js";

const floor1 = new ParkingFloor(1);
const floor2 = new ParkingFloor(2);

floor1.addSpot(new ParkingSpot("F1-S1", 1, SpotType.SMALL));
floor1.addSpot(new ParkingSpot("F1-M1", 1, SpotType.MEDIUM));
floor1.addSpot(new ParkingSpot("F1-L1", 1, SpotType.LARGE));

floor2.addSpot(new ParkingSpot("F2-S1", 2, SpotType.SMALL));
floor2.addSpot(new ParkingSpot("F2-M1", 2, SpotType.MEDIUM));
floor2.addSpot(new ParkingSpot("F2-L1", 2, SpotType.LARGE));

const parkingLot = new ParkingLot([floor1, floor2]);

const allocationService = new SpotAllocationService(parkingLot);
const pricingService = new PricingService();
const parkingService = new ParkingService(
  parkingLot,
  allocationService,
  pricingService
);

console.log("🚗 Vehicle 1 entering (CAR)");
const carEntry = parkingService.parkVehicle(
  "KA01AB1234",
  VehicleType.CAR
);
console.log(carEntry);

console.log("🏍 Vehicle 2 entering (MOTORCYCLE)");
const bikeEntry = parkingService.parkVehicle(
  "KA02CD5678",
  VehicleType.MOTORCYCLE
);
console.log(bikeEntry);

setTimeout(() => {
  console.log("🚙 Vehicle 1 exiting");
  const carExit = parkingService.unparkVehicle(carEntry.ticketId);
  console.log(carExit);

  console.log("🏍 Vehicle 2 exiting");
  const bikeExit = parkingService.unparkVehicle(bikeEntry.ticketId);
  console.log(bikeExit);
}, 2000);
