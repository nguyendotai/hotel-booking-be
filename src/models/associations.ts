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

export const setupAssociations = () => {
  // Location
  Location.hasMany(Hotel, { foreignKey: "locationId" });
  Hotel.belongsTo(Location, { foreignKey: "locationId" });

  // Hotel - Room
  Hotel.hasMany(Room, { foreignKey: "hotelId" });
  Room.belongsTo(Hotel, { foreignKey: "hotelId" });

  // Booking
  User.hasMany(Booking, { foreignKey: "userId" });
  Booking.belongsTo(User, { foreignKey: "userId" });

  Room.hasMany(Booking, { foreignKey: "roomId" });
  Booking.belongsTo(Room, { foreignKey: "roomId" });

  // Payment
  Booking.hasOne(Payment, { foreignKey: "bookingId" });
  Payment.belongsTo(Booking, { foreignKey: "bookingId" });

  // Review
  User.hasMany(Review, { foreignKey: "userId" });
  Review.belongsTo(User, { foreignKey: "userId" });

  Hotel.hasMany(Review, { foreignKey: "hotelId" });
  Review.belongsTo(Hotel, { foreignKey: "hotelId" });

  // Amenity
  Hotel.belongsToMany(Amenity, { through: HotelAmenity });
  Amenity.belongsToMany(Hotel, { through: HotelAmenity });

  // Images
  Room.hasMany(RoomImage, { foreignKey: "roomId" });
  RoomImage.belongsTo(Room, { foreignKey: "roomId" });

  Hotel.hasMany(HotelImage, { foreignKey: "hotelId" });
  HotelImage.belongsTo(Hotel, { foreignKey: "hotelId" });

  // Wishlist
  User.belongsToMany(Hotel, { through: Wishlist });
  Hotel.belongsToMany(User, { through: Wishlist });

  // Coupon
  User.hasMany(Coupon, { foreignKey: "userId" });
  Coupon.belongsTo(User, { foreignKey: "userId" });

  // Notification
  User.hasMany(Notification, { foreignKey: "userId" });
  Notification.belongsTo(User, { foreignKey: "userId" });
};