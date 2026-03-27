import { DataTypes, Model, Optional } from "sequelize";
import { sequelize } from "../config/database";

interface RoomAttributes {
  id: number;
  name: string;
  slug: string;
  price: number;
  capacity: number;
  hotelId: number;
}

interface RoomCreation extends Optional<RoomAttributes, "id"> {}

export class Room extends Model<RoomAttributes, RoomCreation> {
  public id!: number;
  public name!: string;
  public slug!: string;
  public price!: number;
  public capacity!: number;
  public hotelId!: number;

  static initModel() {
    Room.init(
      {
        id: { type: DataTypes.INTEGER, autoIncrement: true, primaryKey: true },
        name: DataTypes.STRING,
        slug: DataTypes.STRING,
        price: DataTypes.FLOAT,
        capacity: DataTypes.INTEGER,
        hotelId: DataTypes.INTEGER,
      },
      { sequelize, modelName: "Room" }
    );
  }
}