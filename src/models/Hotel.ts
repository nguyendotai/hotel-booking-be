import { DataTypes, Model, Optional } from "sequelize";
import { sequelize } from "../config/database";

interface HotelAttributes {
  id: number;
  name: string;
  slug: string;
  description: string;
  address: string;
  star_rating: number;
}

interface HotelCreation extends Optional<HotelAttributes, "id"> {}

export class Hotel extends Model<HotelAttributes, HotelCreation> {
  public id!: number;
  public name!: string;
  public slug!: string;
  public description!: string;
  public address!: string;
  public star_rating!: number;

  static initModel() {
    Hotel.init(
      {
        id: { type: DataTypes.INTEGER, autoIncrement: true, primaryKey: true },
        name: DataTypes.STRING,
        slug: DataTypes.STRING,
        description: DataTypes.TEXT,
        address: DataTypes.STRING,
        star_rating: DataTypes.FLOAT,
      },
      { sequelize, modelName: "Hotel" }
    );
  }
}