import { sql } from "drizzle-orm";
import { pgTable, text, varchar, integer, timestamp, pgEnum } from "drizzle-orm/pg-core";
import { createInsertSchema } from "drizzle-zod";
import { z } from "zod";

// Enums
export const userRoleEnum = pgEnum("user_role", ["DONO", "EQUIPE"]);
export const vehicleLocationEnum = pgEnum("vehicle_location", [
  "Entrada",
  "Lavagem",
  "Mecânica",
  "Funilaria",
  "Documentação",
  "Pronto para Venda",
]);
export const costCategoryEnum = pgEnum("cost_category", ["Mecânica", "Estética", "Documentação"]);

// Users table
export const users = pgTable("users", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  username: text("username").notNull().unique(),
  password: text("password").notNull(),
  role: userRoleEnum("role").notNull().default("EQUIPE"),
  createdAt: timestamp("created_at").defaultNow().notNull(),
});

export const insertUserSchema = createInsertSchema(users).omit({
  id: true,
  createdAt: true,
});

export type InsertUser = z.infer<typeof insertUserSchema>;
export type User = typeof users.$inferSelect;

// Vehicles table
export const vehicles = pgTable("vehicles", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  brand: text("brand").notNull(),
  model: text("model").notNull(),
  year: integer("year").notNull(),
  color: text("color").notNull(),
  plate: text("plate").notNull().unique(),
  location: vehicleLocationEnum("location").notNull().default("Entrada"),
  kmOdometer: integer("km_odometer"),
  fuelType: text("fuel_type"),
  mainImageUrl: text("main_image_url"),
  features: text("features").array(),
  notes: text("notes"),
  createdAt: timestamp("created_at").defaultNow().notNull(),
  updatedAt: timestamp("updated_at").defaultNow().notNull(),
  locationChangedAt: timestamp("location_changed_at").defaultNow().notNull(),
});

export const insertVehicleSchema = createInsertSchema(vehicles).omit({
  id: true,
  createdAt: true,
  updatedAt: true,
  locationChangedAt: true,
});

export type InsertVehicle = z.infer<typeof insertVehicleSchema>;
export type Vehicle = typeof vehicles.$inferSelect;

// Vehicle images table
export const vehicleImages = pgTable("vehicle_images", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  vehicleId: varchar("vehicle_id")
    .notNull()
    .references(() => vehicles.id, { onDelete: "cascade" }),
  imageUrl: text("image_url").notNull(),
  order: integer("order").notNull().default(0),
  createdAt: timestamp("created_at").defaultNow().notNull(),
});

export const insertVehicleImageSchema = createInsertSchema(vehicleImages).omit({
  id: true,
  createdAt: true,
});

export type InsertVehicleImage = z.infer<typeof insertVehicleImageSchema>;
export type VehicleImage = typeof vehicleImages.$inferSelect;

// Vehicle history table
export const vehicleHistory = pgTable("vehicle_history", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  vehicleId: varchar("vehicle_id")
    .notNull()
    .references(() => vehicles.id, { onDelete: "cascade" }),
  fromLocation: vehicleLocationEnum("from_location"),
  toLocation: vehicleLocationEnum("to_location").notNull(),
  userId: varchar("user_id")
    .notNull()
    .references(() => users.id),
  notes: text("notes"),
  createdAt: timestamp("created_at").defaultNow().notNull(),
});

export const insertVehicleHistorySchema = createInsertSchema(vehicleHistory).omit({
  id: true,
  createdAt: true,
});

export type InsertVehicleHistory = z.infer<typeof insertVehicleHistorySchema>;
export type VehicleHistory = typeof vehicleHistory.$inferSelect;

// Vehicle costs table
export const vehicleCosts = pgTable("vehicle_costs", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  vehicleId: varchar("vehicle_id")
    .notNull()
    .references(() => vehicles.id, { onDelete: "cascade" }),
  category: costCategoryEnum("category").notNull(),
  description: text("description").notNull(),
  value: integer("value").notNull(), // stored in cents
  date: timestamp("date").notNull(),
  createdAt: timestamp("created_at").defaultNow().notNull(),
});

export const insertVehicleCostSchema = createInsertSchema(vehicleCosts).omit({
  id: true,
  createdAt: true,
});

export type InsertVehicleCost = z.infer<typeof insertVehicleCostSchema>;
export type VehicleCost = typeof vehicleCosts.$inferSelect;
