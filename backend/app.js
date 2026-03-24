const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");
const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");

const app = express();
app.use(cors());
app.use(express.json());

// JWT Secret
const JWT_SECRET = process.env.JWT_SECRET || "giftshop_secret_key_2024";

// MongoDB connection
const mongoUri = process.env.MONGO_URI || "mongodb://mongo:27017/giftshop";
mongoose.connect(mongoUri)
  .then(() => console.log("MongoDB Connected"))
  .catch(err => console.log(err));

// User Schema
const userSchema = new mongoose.Schema({
  name: { type: String, required: true },
  email: { type: String, required: true, unique: true },
  password: { type: String, required: true },
  phone: { type: String },
  address: { type: String },
  createdAt: { type: Date, default: Date.now }
});

const User = mongoose.model("User", userSchema);

// Product Schema
const productSchema = new mongoose.Schema({
  name: { type: String, required: true },
  price: { type: Number, required: true },
  description: { type: String },
  category: { type: String, required: true },
  inStock: { type: Boolean, default: true },
  createdAt: { type: Date, default: Date.now }
});

const Product = mongoose.model("Product", productSchema);

// Order Schema
const orderSchema = new mongoose.Schema({
  items: [{
    name: String,
    price: Number,
    quantity: Number
  }],
  totalAmount: Number,
  customerName: String,
  customerEmail: String,
  customerPhone: String,
  shippingAddress: String,
  paymentMethod: String,
  cardNumber: String,
  paymentStatus: { type: String, default: 'pending' },
  status: { type: String, default: 'pending' },
  createdAt: { type: Date, default: Date.now }
});

const Order = mongoose.model("Order", orderSchema);

// Seed sample products
const seedProducts = async () => {
  try {
    const count = await Product.countDocuments();
    if (count === 0) {
      const sampleProducts = [
        { name: "Teddy Bear", price: 499, description: "Soft and cuddly teddy bear", category: "Toys" },
        { name: "Chocolate Box", price: 299, description: "Premium assorted chocolates", category: "Food" },
        { name: "Flower Bouquet", price: 799, description: "Fresh mixed flowers arrangement", category: "Flowers" },
        { name: "Watch", price: 1999, description: "Elegant analog watch", category: "Accessories" },
        { name: "Photo Frame", price: 199, description: "Digital photo frame", category: "Electronics" },
        { name: "Jewelry Set", price: 1499, description: "Gold-plated jewelry set", category: "Jewelry" },
        { name: "Perfume", price: 899, description: "Designer fragrance", category: "Beauty" },
        { name: "Greeting Card", price: 99, description: "Musical birthday card", category: "Cards" }
      ];
      await Product.insertMany(sampleProducts);
      console.log("Sample products seeded successfully");
    }
  } catch (error) {
    console.log("Error seeding products:", error);
  }
};

// Seed products on startup
seedProducts();

// Authentication endpoints
app.post("/api/auth/signup", async (req, res) => {
  try {
    const { name, email, password, phone, address } = req.body;
    
    // Check if user already exists
    const existingUser = await User.findOne({ email });
    if (existingUser) {
      return res.status(400).json({ error: "User already exists with this email" });
    }
    
    // Hash password
    const hashedPassword = await bcrypt.hash(password, 12);
    
    // Create new user
    const user = new User({
      name,
      email,
      password: hashedPassword,
      phone,
      address
    });
    
    await user.save();
    
    // Generate JWT token
    const token = jwt.sign(
      { userId: user._id, email: user.email },
      JWT_SECRET,
      { expiresIn: '7d' }
    );
    
    res.status(201).json({
      message: "User created successfully!",
      token,
      user: {
        id: user._id,
        name: user.name,
        email: user.email,
        phone: user.phone,
        address: user.address
      }
    });
  } catch (error) {
    console.error("Signup error:", error);
    res.status(400).json({ error: "Failed to create user" });
  }
});

app.post("/api/auth/login", async (req, res) => {
  try {
    const { email, password } = req.body;
    
    // Find user by email
    const user = await User.findOne({ email });
    if (!user) {
      return res.status(401).json({ error: "Invalid credentials" });
    }
    
    // Compare password
    const isMatch = await bcrypt.compare(password, user.password);
    if (!isMatch) {
      return res.status(401).json({ error: "Invalid credentials" });
    }
    
    // Generate JWT token
    const token = jwt.sign(
      { userId: user._id, email: user.email },
      JWT_SECRET,
      { expiresIn: '7d' }
    );
    
    res.json({
      message: "Login successful!",
      token,
      user: {
        id: user._id,
        name: user.name,
        email: user.email,
        phone: user.phone,
        address: user.address
      }
    });
  } catch (error) {
    console.error("Login error:", error);
    res.status(500).json({ error: "Login failed" });
  }
});

// Middleware to verify JWT token
const authenticateToken = (req, res, next) => {
  const authHeader = req.headers['authorization'];
  const token = authHeader && authHeader.split(' ')[1];
  
  if (!token) {
    return res.status(401).json({ error: "Access token required" });
  }
  
  jwt.verify(token, JWT_SECRET, (err, user) => {
    if (err) {
      return res.status(403).json({ error: "Invalid or expired token" });
    }
    req.user = user;
    next();
  });
};

// Protected route to get user profile
app.get("/api/auth/profile", authenticateToken, async (req, res) => {
  try {
    const user = await User.findById(req.user.userId).select('-password');
    if (!user) {
      return res.status(404).json({ error: "User not found" });
    }
    res.json(user);
  } catch (error) {
    res.status(500).json({ error: "Failed to fetch profile" });
  }
});

// Root endpoint
app.get("/", (req, res) => {
  res.send("Hello Charu! Backend is working 🚀");
});

// Users API endpoints
app.get("/api/users", async (req, res) => {
  try {
    const users = await User.find();
    res.json(users);
  } catch (error) {
    res.status(500).json({ error: "Failed to fetch users" });
  }
});

app.post("/api/users", async (req, res) => {
  try {
    const user = new User(req.body);
    await user.save();
    res.status(201).json(user);
  } catch (error) {
    res.status(400).json({ error: "Failed to create user" });
  }
});

app.get("/api/users/:id", async (req, res) => {
  try {
    const user = await User.findById(req.params.id);
    if (!user) {
      return res.status(404).json({ error: "User not found" });
    }
    res.json(user);
  } catch (error) {
    res.status(500).json({ error: "Failed to fetch user" });
  }
});

app.put("/api/users/:id", async (req, res) => {
  try {
    const user = await User.findByIdAndUpdate(req.params.id, req.body, { new: true });
    if (!user) {
      return res.status(404).json({ error: "User not found" });
    }
    res.json(user);
  } catch (error) {
    res.status(400).json({ error: "Failed to update user" });
  }
});

app.delete("/api/users/:id", async (req, res) => {
  try {
    const user = await User.findByIdAndDelete(req.params.id);
    if (!user) {
      return res.status(404).json({ error: "User not found" });
    }
    res.json({ message: "User deleted successfully" });
  } catch (error) {
    res.status(500).json({ error: "Failed to delete user" });
  }
});

// Products API endpoints
app.get("/api/products", async (req, res) => {
  try {
    const products = await Product.find();
    res.json(products);
  } catch (error) {
    res.status(500).json({ error: "Failed to fetch products" });
  }
});

app.post("/api/products", async (req, res) => {
  try {
    const product = new Product(req.body);
    await product.save();
    res.status(201).json(product);
  } catch (error) {
    res.status(400).json({ error: "Failed to create product" });
  }
});

app.get("/api/products/:id", async (req, res) => {
  try {
    const product = await Product.findById(req.params.id);
    if (!product) {
      return res.status(404).json({ error: "Product not found" });
    }
    res.json(product);
  } catch (error) {
    res.status(500).json({ error: "Failed to fetch product" });
  }
});

app.put("/api/products/:id", async (req, res) => {
  try {
    const product = await Product.findByIdAndUpdate(req.params.id, req.body, { new: true });
    if (!product) {
      return res.status(404).json({ error: "Product not found" });
    }
    res.json(product);
  } catch (error) {
    res.status(400).json({ error: "Failed to update product" });
  }
});

app.delete("/api/products/:id", async (req, res) => {
  try {
    const product = await Product.findByIdAndDelete(req.params.id);
    if (!product) {
      return res.status(404).json({ error: "Product not found" });
    }
    res.json({ message: "Product deleted successfully" });
  } catch (error) {
    res.status(500).json({ error: "Failed to delete product" });
  }
});

// Payment processing endpoint
app.post("/api/payment/process", async (req, res) => {
  try {
    const { 
      items, 
      totalAmount, 
      customerName, 
      customerEmail, 
      customerPhone, 
      shippingAddress,
      paymentMethod,
      cardNumber,
      cardExpiry,
      cardCVV
    } = req.body;
    
    // Validate payment data
    if (!paymentMethod || !cardNumber || !cardExpiry || !cardCVV) {
      return res.status(400).json({ error: "Payment information incomplete" });
    }
    
    // Simulate payment processing (in real app, integrate with payment gateway)
    const paymentSuccessful = true; // Simulate successful payment
    
    if (!paymentSuccessful) {
      return res.status(400).json({ error: "Payment failed. Please try again." });
    }
    
    // Create order with payment details
    const order = new Order({
      items: items.map(item => ({
        name: item.name,
        price: item.price,
        quantity: 1
      })),
      totalAmount,
      customerName,
      customerEmail,
      customerPhone,
      shippingAddress,
      paymentMethod,
      cardNumber: `****-****-****-${cardNumber.slice(-4)}`, // Only store last 4 digits
      paymentStatus: 'completed',
      status: 'confirmed'
    });
    
    await order.save();
    
    res.status(201).json({ 
      message: "Payment successful! Order placed.", 
      orderId: order._id,
      order: order,
      paymentStatus: 'completed'
    });
  } catch (error) {
    console.error("Payment error:", error);
    res.status(400).json({ error: "Payment processing failed" });
  }
});

// Order/Checkout API endpoint
app.post("/api/orders", async (req, res) => {
  try {
    const { items, totalAmount, customerName, customerEmail, customerPhone, shippingAddress } = req.body;
    
    const order = new Order({
      items: items.map(item => ({
        name: item.name,
        price: item.price,
        quantity: 1
      })),
      totalAmount,
      customerName,
      customerEmail,
      customerPhone,
      shippingAddress
    });
    
    await order.save();
    res.status(201).json({ 
      message: "Order placed successfully!", 
      orderId: order._id,
      order: order
    });
  } catch (error) {
    console.error("Order error:", error);
    res.status(400).json({ error: "Failed to place order" });
  }
});

app.get("/api/orders", async (req, res) => {
  try {
    const orders = await Order.find().sort({ createdAt: -1 });
    res.json(orders);
  } catch (error) {
    res.status(500).json({ error: "Failed to fetch orders" });
  }
});

app.listen(3000, () => {
  console.log("Server running on port 3000");
});