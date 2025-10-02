import mongoose from "mongoose";
import dotenv from "dotenv";
import User from "./models/User.js"; // adjust path if needed

dotenv.config();

const seedAdmin = async () => {
  try {
    await mongoose.connect(process.env.MONGO_URI, {
      useNewUrlParser: true,
      useUnifiedTopology: true,
    });
    console.log("✅ MongoDB Connected");

    const email = "admin@gmail.com";

    // Check if admin already exists
    const existingUser = await User.findOne({ email });
    if (existingUser) {
      console.log("⚠️ Admin user already exists!");
      process.exit();
    }

    // Create new admin (plain password is fine, will be hashed automatically)
    const adminUser = new User({
      name: "Admin User",
      email,
      password: "password123",
    });

    await adminUser.save();
    console.log("🎉 Admin user created successfully!");
    console.log(`👉 Email: ${email}`);
    console.log(`👉 Password: password123`);

    process.exit();
  } catch (error) {
    console.error("❌ Error seeding admin:", error.message);
    process.exit(1);
  }
};

seedAdmin();
