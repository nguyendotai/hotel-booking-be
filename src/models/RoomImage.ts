import { DataTypes, Model, Optional } from "sequelize";
import { sequelize } from "../config/database";

interface Attr {
  id: number;
  url: string;
  roomId: number;
}

export class RoomImage extends Model<Attr> {
  public id!: number;
  public url!: string;
  public roomId!: number;

  static initModel() {
    RoomImage.init(
      {
        id: { type: DataTypes.INTEGER, autoIncrement: true, primaryKey: true },
        url: DataTypes.STRING,
        roomId: DataTypes.INTEGER,
      },
      { sequelize, modelName: "RoomImage" }
    );
  }
}