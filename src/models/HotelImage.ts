import { DataTypes, Model, Optional } from "sequelize";
import { sequelize } from "../config/database";

interface Attr {
  id: number;
  url: string;
  hotelId: number;
}

export class HotelImage extends Model<Attr> {
  public id!: number;
  public url!: string;
  public hotelId!: number;

  static initModel() {
    HotelImage.init(
      {
        id: { type: DataTypes.INTEGER, autoIncrement: true, primaryKey: true },
        url: DataTypes.STRING,
        hotelId: DataTypes.INTEGER,
      },
      { sequelize, modelName: "HotelImage" }
    );
  }
}