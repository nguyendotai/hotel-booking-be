import { DataTypes, Model, Optional } from "sequelize";
import { sequelize } from "../config/database";

interface Attr {
  id: number;
  message: string;
  isRead: boolean;
  userId: number;
}

export class Notification extends Model<Attr> {
  public id!: number;
  public message!: string;
  public isRead!: boolean;
  public userId!: number;

  static initModel() {
    Notification.init(
      {
        id: { type: DataTypes.INTEGER, autoIncrement: true, primaryKey: true },
        message: DataTypes.STRING,
        isRead: { type: DataTypes.BOOLEAN, defaultValue: false },
        userId: DataTypes.INTEGER,
      },
      { sequelize, modelName: "Notification" }
    );
  }
}