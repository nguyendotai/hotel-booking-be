import { DataTypes, Model, Optional } from "sequelize";
import { sequelize } from "../config/database";

export class Wishlist extends Model {
  static initModel() {
    Wishlist.init({}, { sequelize, modelName: "Wishlist" });
  }
}