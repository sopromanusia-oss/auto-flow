import { 
  type User, 
  type InsertUser,
  type Vehicle,
  type InsertVehicle,
  type VehicleImage,
  type InsertVehicleImage,
  type VehicleHistory,
  type InsertVehicleHistory,
  type VehicleCost,
  type InsertVehicleCost,
} from "@shared/schema";
import { randomUUID } from "crypto";

export interface IStorage {
  // Users
  getUser(id: string): Promise<User | undefined>;
  getUserByUsername(username: string): Promise<User | undefined>;
  createUser(user: InsertUser): Promise<User>;
  
  // Vehicles
  getAllVehicles(): Promise<Vehicle[]>;
  getVehicle(id: string): Promise<Vehicle | undefined>;
  createVehicle(vehicle: InsertVehicle): Promise<Vehicle>;
  updateVehicle(id: string, vehicle: Partial<InsertVehicle>): Promise<Vehicle | undefined>;
  deleteVehicle(id: string): Promise<boolean>;
  
  // Vehicle Images
  getVehicleImages(vehicleId: string): Promise<VehicleImage[]>;
  addVehicleImage(image: InsertVehicleImage): Promise<VehicleImage>;
  deleteVehicleImage(id: string): Promise<boolean>;
  
  // Vehicle History
  getVehicleHistory(vehicleId: string): Promise<VehicleHistory[]>;
  addVehicleHistory(history: InsertVehicleHistory): Promise<VehicleHistory>;
  
  // Vehicle Costs
  getVehicleCosts(vehicleId: string): Promise<VehicleCost[]>;
  addVehicleCost(cost: InsertVehicleCost): Promise<VehicleCost>;
  deleteCost(id: string): Promise<boolean>;
}

export class MemStorage implements IStorage {
  private users: Map<string, User>;
  private vehicles: Map<string, Vehicle>;
  private vehicleImages: Map<string, VehicleImage>;
  private vehicleHistory: Map<string, VehicleHistory>;
  private vehicleCosts: Map<string, VehicleCost>;

  constructor() {
    this.users = new Map();
    this.vehicles = new Map();
    this.vehicleImages = new Map();
    this.vehicleHistory = new Map();
    this.vehicleCosts = new Map();
  }

  // Users
  async getUser(id: string): Promise<User | undefined> {
    return this.users.get(id);
  }

  async getUserByUsername(username: string): Promise<User | undefined> {
    return Array.from(this.users.values()).find(
      (user) => user.username === username,
    );
  }

  async createUser(insertUser: InsertUser): Promise<User> {
    const id = randomUUID();
    const user: User = { 
      ...insertUser, 
      id,
      role: insertUser.role || "EQUIPE",
      createdAt: new Date()
    };
    this.users.set(id, user);
    return user;
  }

  // Vehicles
  async getAllVehicles(): Promise<Vehicle[]> {
    return Array.from(this.vehicles.values());
  }

  async getVehicle(id: string): Promise<Vehicle | undefined> {
    return this.vehicles.get(id);
  }

  async createVehicle(insertVehicle: InsertVehicle): Promise<Vehicle> {
    const id = randomUUID();
    const now = new Date();
    const vehicle: Vehicle = {
      ...insertVehicle,
      id,
      createdAt: now,
      updatedAt: now,
      locationChangedAt: now,
    };
    this.vehicles.set(id, vehicle);
    return vehicle;
  }

  async updateVehicle(id: string, updates: Partial<InsertVehicle>): Promise<Vehicle | undefined> {
    const vehicle = this.vehicles.get(id);
    if (!vehicle) return undefined;

    const updated: Vehicle = {
      ...vehicle,
      ...updates,
      updatedAt: new Date(),
      locationChangedAt: updates.location !== vehicle.location ? new Date() : vehicle.locationChangedAt,
    };
    this.vehicles.set(id, updated);
    return updated;
  }

  async deleteVehicle(id: string): Promise<boolean> {
    return this.vehicles.delete(id);
  }

  // Vehicle Images
  async getVehicleImages(vehicleId: string): Promise<VehicleImage[]> {
    return Array.from(this.vehicleImages.values())
      .filter(img => img.vehicleId === vehicleId)
      .sort((a, b) => a.order - b.order);
  }

  async addVehicleImage(insertImage: InsertVehicleImage): Promise<VehicleImage> {
    const id = randomUUID();
    const image: VehicleImage = {
      ...insertImage,
      id,
      createdAt: new Date(),
    };
    this.vehicleImages.set(id, image);
    return image;
  }

  async deleteVehicleImage(id: string): Promise<boolean> {
    return this.vehicleImages.delete(id);
  }

  // Vehicle History
  async getVehicleHistory(vehicleId: string): Promise<VehicleHistory[]> {
    return Array.from(this.vehicleHistory.values())
      .filter(h => h.vehicleId === vehicleId)
      .sort((a, b) => b.createdAt.getTime() - a.createdAt.getTime());
  }

  async addVehicleHistory(insertHistory: InsertVehicleHistory): Promise<VehicleHistory> {
    const id = randomUUID();
    const history: VehicleHistory = {
      ...insertHistory,
      id,
      createdAt: new Date(),
    };
    this.vehicleHistory.set(id, history);
    return history;
  }

  // Vehicle Costs
  async getVehicleCosts(vehicleId: string): Promise<VehicleCost[]> {
    return Array.from(this.vehicleCosts.values())
      .filter(c => c.vehicleId === vehicleId)
      .sort((a, b) => b.date.getTime() - a.date.getTime());
  }

  async addVehicleCost(insertCost: InsertVehicleCost): Promise<VehicleCost> {
    const id = randomUUID();
    const cost: VehicleCost = {
      ...insertCost,
      id,
      createdAt: new Date(),
    };
    this.vehicleCosts.set(id, cost);
    return cost;
  }

  async deleteCost(id: string): Promise<boolean> {
    return this.vehicleCosts.delete(id);
  }
}

export const storage = new MemStorage();
