import { sequelize } from "../config/database";

// import models
import { User } from "./User";
import { Hotel } from "./Hotel";
import { Room } from "./Room";
import { Booking } from "./Booking";
import { Payment } from "./Payment";
import { Review } from "./Review";
import { Amenity } from "./Amenity";
import { HotelAmenity } from "./Hotel_Amenity";
import { RoomImage } from "./RoomImage";
import { HotelImage } from "./HotelImage";
import { Wishlist } from "./Wishlist";
import { Coupon } from "./Coupon";
import { Notification } from "./Notification";
import { Location } from "./Location";

// 👇 IMPORT associations
import { setupAssociations } from "./associations";

export const syncDB = async () => {
  try {
    // 🔥 1. INIT MODELS
    User.initModel();
    Hotel.initModel();
    Room.initModel();
    Booking.initModel();
    Payment.initModel();
    Review.initModel();
    Amenity.initModel();
    HotelAmenity.initModel();
    RoomImage.initModel();
    HotelImage.initModel();
    Wishlist.initModel();
    Coupon.initModel();
    Notification.initModel();
    Location.initModel();

    // 🔥 2. SETUP RELATIONS (CỰC QUAN TRỌNG)
    setupAssociations();

    // 🔥 3. CONNECT DB
    await sequelize.authenticate();
    console.log("✅ Database connected!");

    // 🔥 4. SYNC
    await sequelize.sync();
    // await sequelize.sync({ alter: true });

    console.log("✅ All models synced!");
  } catch (error) {
    console.error("❌ Sync failed:", error);
  }
};