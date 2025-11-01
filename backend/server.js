require("dotenv").config();
const express = require("express");
const Razorpay = require("razorpay");
const payment = require("./routes/productRoutes")

const app = express();

export const instance = new Razorpay({
  key_id: process.env.RAZORPAY_API_KEY,
  key_secret: process.env.RAZORPAY_API_SECRET
});

app.use(express.json());
app.use("/api/v1", payment);


let PORT = process.env.PORT || 4500
app.listen(PORT, ()=>{
    console.log(`Server started at PORT ${PORT}`);
})