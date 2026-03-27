import { sequelize } from "../config/database";

// 👇 IMPORT MODELS Ở ĐÂY (rất quan trọng)
// import "../models/User";
// import "../models/Hotel";
// import "../models/Room";
// thêm các model khác sau

export const syncDB = async () => {
  try {
    await sequelize.authenticate();
    console.log("✅ Database connected!");

    await sequelize.sync(); // hoặc { alter: true }
    console.log("✅ All models synced!");
  } catch (error) {
    console.error("❌ Sync failed:", error);
  }
};