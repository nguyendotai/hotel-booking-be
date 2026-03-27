import { DataTypes, Model, Optional } from "sequelize";
import { sequelize } from "../config/database";

interface PaymentAttributes {
  id: number;
  method: string;
  status: string;
  amount: number;
  bookingId: number;
}

interface Creation extends Optional<PaymentAttributes, "id"> {}

export class Payment extends Model<PaymentAttributes, Creation> {
  public id!: number;
  public method!: string;
  public status!: string;
  public amount!: number;
  public bookingId!: number;

  static initModel() {
    Payment.init(
      {
        id: { type: DataTypes.INTEGER, autoIncrement: true, primaryKey: true },
        method: DataTypes.STRING,
        status: DataTypes.STRING,
        amount: DataTypes.FLOAT,
        bookingId: DataTypes.INTEGER,
      },
      { sequelize, modelName: "Payment" }
    );
  }
}