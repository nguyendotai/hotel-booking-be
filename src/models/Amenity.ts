import { DataTypes, Model, Optional } from "sequelize";
import { sequelize } from "../config/database";

interface AmenityAttributes {
  id: number;
  name: string;
}

interface Creation extends Optional<AmenityAttributes, "id"> {}

export class Amenity extends Model<AmenityAttributes, Creation> {
  public id!: number;
  public name!: string;

  static initModel() {
    Amenity.init(
      {
        id: { type: DataTypes.INTEGER, autoIncrement: true, primaryKey: true },
        name: DataTypes.STRING,
      },
      { sequelize, modelName: "Amenity" }
    );
  }
}