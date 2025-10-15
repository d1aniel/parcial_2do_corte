import { Model, DataTypes } from "sequelize";
import { sequelize } from "../database/db";

export class Author extends Model {
  public id!: number;
  public name!: string;
  public email!: string;
  public bio!: string;
  public status!: string;
}

export interface AuthorI {
  name: string;
  email: string;
  bio: string;
  status?: string;
}

Author.init(
  {
    id: {
      type: DataTypes.INTEGER,
      primaryKey: true,
      autoIncrement: true,
    },
    name: {
      type: DataTypes.STRING,
      allowNull: false,
    },
    email: {
      type: DataTypes.STRING,
      allowNull: false,
      unique: true,
    },
    bio: {
      type: DataTypes.TEXT,
      allowNull: true,
    },
    status: {
      type: DataTypes.ENUM("ACTIVE", "INACTIVE"),
      defaultValue: "ACTIVE",
    },
  },
  {
    sequelize,
    modelName: "author",
    tableName: "authors",
    timestamps: true,
  }
);
