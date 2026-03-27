import { DataTypes, Model, Optional } from "sequelize";
import { sequelize } from "../config/database";

interface Attr {
  id: number;
  code: string;
  discount: number;
  expiredAt: Date;
  userId: number;
}

export class Coupon extends Model<Attr> {
  public id!: number;
  public code!: string;
  public discount!: number;
  public expiredAt!: Date;
  public userId!: number;

  static initModel() {
    Coupon.init(
      {
        id: { type: DataTypes.INTEGER, autoIncrement: true, primaryKey: true },
        code: DataTypes.STRING,
        discount: DataTypes.FLOAT,
        expiredAt: DataTypes.DATE,
        userId: DataTypes.INTEGER,
      },
      { sequelize, modelName: "Coupon" }
    );
  }
}