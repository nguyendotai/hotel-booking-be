import { DataTypes, Model, Optional } from "sequelize";
import { sequelize } from "../config/database";

interface ReviewAttributes {
  id: number;
  rating: number;
  comment: string;
  userId: number;
  hotelId: number;
}

interface Creation extends Optional<ReviewAttributes, "id"> {}

export class Review extends Model<ReviewAttributes, Creation> {
  public id!: number;
  public rating!: number;
  public comment!: string;
  public userId!: number;
  public hotelId!: number;

  static initModel() {
    Review.init(
      {
        id: { type: DataTypes.INTEGER, autoIncrement: true, primaryKey: true },
        rating: DataTypes.INTEGER,
        comment: DataTypes.TEXT,
        userId: DataTypes.INTEGER,
        hotelId: DataTypes.INTEGER,
      },
      { sequelize, modelName: "Review" }
    );
  }
}