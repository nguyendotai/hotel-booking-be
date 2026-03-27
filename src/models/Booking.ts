import { DataTypes, Model, Optional } from "sequelize";
import { sequelize } from "../config/database";

interface BookingAttributes {
  id: number;
  checkIn: Date;
  checkOut: Date;
  status: "pending" | "confirmed" | "cancelled";
  totalPrice: number;
  userId: number;
  roomId: number;
}

interface BookingCreation extends Optional<BookingAttributes, "id" | "status"> {}

export class Booking extends Model<BookingAttributes, BookingCreation> {
  public id!: number;
  public checkIn!: Date;
  public checkOut!: Date;
  public status!: "pending" | "confirmed" | "cancelled";
  public totalPrice!: number;
  public userId!: number;
  public roomId!: number;

  static initModel() {
    Booking.init(
      {
        id: { type: DataTypes.INTEGER, autoIncrement: true, primaryKey: true },
        checkIn: DataTypes.DATE,
        checkOut: DataTypes.DATE,
        status: {
          type: DataTypes.ENUM("pending", "confirmed", "cancelled"),
          defaultValue: "pending",
        },
        totalPrice: DataTypes.FLOAT,
        userId: DataTypes.INTEGER,
        roomId: DataTypes.INTEGER,
      },
      { sequelize, modelName: "Booking" }
    );
  }
}