import VehicleType from "../enums/vehicleType.js";

class PricingService {
  constructor() {
    // hourly rates (can be externalized later)
    this.ratesPerHour = {
      [VehicleType.MOTORCYCLE]: 10,
      [VehicleType.CAR]: 20,
      [VehicleType.BUS]: 50,
    };
  }

  calculateFee(vehicleType, entryTime, exitTime) {
    if (exitTime < entryTime) {
      throw new Error("Exit time cannot be before entry time");
    }

    const rate = this.ratesPerHour[vehicleType];
    if (!rate) {
      throw new Error(`No pricing defined for vehicle type: ${vehicleType}`);
    }

    const durationInMs = exitTime - entryTime;
    const durationInHours = Math.ceil(
      durationInMs / (1000 * 60 * 60)
    );

    return durationInHours * rate;
  }
}

export default PricingService;
