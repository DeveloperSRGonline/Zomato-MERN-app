// requiring models
const userModel = require("../models/user.model");
const foodPartnerModel = require("../models/foodpartner.model");

// security related term
const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");

// user register controller
async function registerUser(req, res) {
  const { fullName, email, password } = req.body;

  const isUserAlreadyExist = await userModel.findOne({ email });

  if (isUserAlreadyExist) {
    return res.status(409).json({
      message: "User already exists",
    });
  }

  const hashedPassword = await bcrypt.hash(password, 10);

  const newUser = await userModel.create({
    fullName,
    email,
    password: hashedPassword,
  });

  const generatedToken = jwt.sign({ id: newUser._id }, process.env.JWT_SECRET);

  res.cookie("token", generatedToken);

  res.status(201).json({
    message: "User registered successfully",
    user: {
      _id: newUser._id,
      fullName: newUser.fullName,
      email: newUser.email,
    },
  });
}

// user login controller
async function loginUser(req, res) {
  const { email, password } = req.body;

  const user = await userModel.findOne({ email });

  if (!user) {
    return res.status(404).json({
      message: "Invalid username or password",
    });
  }

  const isPasswordValid = await bcrypt.compare(password, user.password);

  if (!isPasswordValid) {
    return res.status(404).json({
      message: "Invalid username or password",
    });
  }

  const generatedToken = jwt.sign({ id: user._id }, process.env.JWT_SECRET);

  res.cookie("token", generatedToken);

  res.status(200).json({
    message: "User logged in successfully",
    user: {
      _id: user._id,
      fullname: user.fullName,
      email: user.email,
    },
  });
}

// user logout controller
async function logoutUser(req, res) {
  res.clearCookie("token");
  res.status(200).json({
    message: "User logged out successfully",
  });
}

// foodPartner register controller
async function registerFoodPartner(req, res) {
  // extracting all the details from req.body
  const {profilePic, businessName, email, password,phone,address,contactName } = req.body;

  // checking that foodpartner is already exist with same email or not
  const isAccountAlreadyExist = await foodPartnerModel.findOne({ email });

  // if foodpartner exist
  if (isAccountAlreadyExist) {
    return res.status(409).json({
      message: "Account already exists",
    });
  }

  // hashing password for securty reason
  const hashedPassword = await bcrypt.hash(password, 10);

  // creating foodpartner and saving in mongodb
  const foodPartner = await foodPartnerModel.create({
    profilePic,
    businessName,
    email,
    password: hashedPassword,
    phone,
    address,
    contactName
  });

  

  // now se generate token for the foodpartner with the same id of foodpartner we created just now
  const generatedToken = jwt.sign(
    { id: foodPartner._id },
    process.env.JWT_SECRET
  );

  // saving token in cookie
  res.cookie("token", generatedToken);

  // finally sending resoponse that foodpartner registered successfully
  res.status(200).json({
    message: "Foodpartner registered successfully",
    foodPartner:{
        _id:foodPartner._id,
        name:foodPartner.name,
        email:foodPartner.email,
        address:foodPartner.address,
        
    }
  });
}

// foodPartner login controller
async function loginFoodPartner(req, res) {
  const { email, password } = req.body;

  const foodPartner = await foodPartnerModel.findOne({ email });

  if (!foodPartner) {
    return res.status(404).json({
      message: "Invalid username or password",
    });
  }

  const isPasswordValid = await bcrypt.compare(password, foodPartner.password);

  if (!isPasswordValid) {
    return res.status(404).json({
      message: "Invalid username or password",
    });
  }

  const generatedToken = jwt.sign(
    { id: foodPartner._id },
    process.env.JWT_SECRET
  );

  res.cookie("token", generatedToken,{
    httpOnly:true,
    secure:true,
    sameSite:"none"
  });

  res.status(200).json({
    message: "Foodpartner logged in successfully",
    email: foodPartner.email,
    businessName: foodPartner.businessName,
    phone: foodPartner.phone,
    address: foodPartner.address,
    contactName: foodPartner.contactName,
  });
}

// foodPartner logout controller
async function logoutFoodPartner(req, res) {
  res.clearCookie("token");
  res.status(200).json({
    message: "Foodpartner logged out successfully",
  });
}


module.exports = {
  registerUser,
  loginUser,
  logoutUser,
  registerFoodPartner,
  loginFoodPartner,
  logoutFoodPartner,
};
