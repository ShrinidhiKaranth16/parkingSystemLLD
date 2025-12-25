import VehicleType from "../enums/vehicleType.js";
class Vehicle {
    constructor(vehicleNumber, vehicleType) {
        if (!Object.values(VehicleType).includes(vehicleType)) {
            throw new Error(`Invalid vehicle type: ${vehicleType}`);
        }
        this.vehicleNumber = vehicleNumber;
        this.vehicleType = vehicleType;
        Object.freeze(this)
    }
}

export default Vehicle;