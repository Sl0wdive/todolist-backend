import sequelize from "./config/database";

(async () => {
  try {
    await sequelize.authenticate();
    console.log("Database connection successful");
  } catch (error) {
    console.error("Database connection failed:", error);
  } finally {
    process.exit();
  }
})();
