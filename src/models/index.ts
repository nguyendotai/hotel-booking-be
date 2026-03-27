const sequelize = require("../config/database");

const syncDB = async () => {
  try {
    // await sequelize.sync({ alter: true });
    await sequelize.sync(); 
    console.log("All models synced successfully!");
  } catch (error) {
    console.error("Sync failed:", error);
  }
};

module.exports = { sequelize, syncDB };