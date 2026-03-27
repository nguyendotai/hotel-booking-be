import { DataTypes, Model, Optional } from "sequelize";
import { sequelize } from "../config/database";

interface LocationAttributes {
  id: number;
  country: string;
  city: string;
  address: string;
}

interface LocationCreation extends Optional<LocationAttributes, "id"> {}

export class Location extends Model<LocationAttributes, LocationCreation> {
  public id!: number;
  public country!: string;
  public city!: string;
  public address!: string;

  static initModel() {
    Location.init(
      {
        id: { type: DataTypes.INTEGER, autoIncrement: true, primaryKey: true },
        country: DataTypes.STRING,
        city: DataTypes.STRING,
        address: DataTypes.STRING,
      },
      { sequelize, modelName: "Location" }
    );
  }
}