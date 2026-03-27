import { DataTypes, Model, Optional } from "sequelize";
import { sequelize } from "../config/database";


export class HotelAmenity extends Model {
  static initModel() {
    HotelAmenity.init({}, { sequelize, modelName: "Hotel_Amenity" });
  }
}