import { Model, DataTypes } from "sequelize";
import { sequelize } from "../database/db";


export class News extends Model {
  public id!: number;
  public title!: string;
  public content!: string;
  public author_id!: number;
  public status!: string;
}

export interface NewsI {
  title: string;
  content: string;
  author_id: number;
  status?: string;
}

News.init(
  {
    id: {
      type: DataTypes.INTEGER,
      primaryKey: true,
      autoIncrement: true,
    },
    title: {
      type: DataTypes.STRING,
      allowNull: false,
    },
    content: {
      type: DataTypes.TEXT,
      allowNull: false,
    },
    author_id: {
      type: DataTypes.INTEGER,
      allowNull: false,
    },
    status: {
      type: DataTypes.ENUM("ACTIVE", "INACTIVE"),
      defaultValue: "ACTIVE",
    },
  },
  {
    sequelize,
    modelName: "news",
    tableName: "news",
    timestamps: true,
  }
);


