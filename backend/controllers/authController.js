const User = require("../models/user");
const ErrorHandler = require("../utils/errorhandler");
const catchAsyncErrors = require("../middlewares/catchAsyncErrors");
const sendToken = require("../utils/jwtToken");
const sendEmail = require("../utils/sendEmail");
const crypto = require("crypto");



// register user => /api/v1/register
exports.registerUser = catchAsyncErrors(async (req, res, next) => {

  const { name, email, password } = req.body;

  const user = await User.create({ 
    name, 
    email, 
    password });

    sendToken(user, 200, res)
    
});



// login user => /api/v1/login
exports.loginUser = catchAsyncErrors(async (req, res, next) => {
    const { email, password } = req.body;
    // check if the email and password are entered by the user
    if (!email || !password) {
      return next(new ErrorHandler("Please enter email and password", 400));
    }

    // check if the user exists and the password is correct we used the .select method because in the user models we put select = false
    const user = await User.findOne({ email }).select("+password");
    if (!user) {
      return next(new ErrorHandler("Invalid email or password", 401));
    }
    // check if the password is correct
    const isPasswordMatch = await user.comparePassword(password);
    if (!isPasswordMatch) {
      return next(new ErrorHandler("Invalid email or password", 401));
    }
    // if the user is found and the password is correct we create a token for the user
    sendToken(user, 200, res)
})



// Forgot password => /api/v1/password/forgot
exports.forgotPassword = catchAsyncErrors(async (req, res, next) => {
  const user = await User.findOne({ email: req.body.email });
  if (!user) {
    return next(new ErrorHandler("User not found", 404));
  }

  // get reset token 
  const resetToken = user.getResetPasswordToken();
  await user.save({validateBeforeSave: false})

  // create reset password url
  const resetUrl = `${req.protocol}://${req.get("host")}/api/v1/reset/${resetToken}`;
  // send email with reset password url
  const message = `You password reset token is :- \n\n ${resetUrl}\n\n`;
  try{
    await sendEmail({
      email: user.email,
      subject: "Trendify Password Recovery",
      message
    })
    res.status(200).json({ 
      success: true, 
      message: `Email sent to : ${user.email}` 
    });

  } catch(error) {
    user.resetPasswordToken = undefined;
    user.resetPasswordExpire = undefined;
    await user.save({validateBeforeSave: false});

    return next(new ErrorHandler(error.message, 500));
  }
})



// reset password => /api/v1/password/reset/:token
exports.resetPassword = catchAsyncErrors(async (req, res, next) => {
    // hash the url token
    const resetPasswordToken = crypto.createHash("sha256").update(req.params.token).digest("hex");
    // find the user by token
    const user = await User.findOne({
      resetPasswordToken,
      resetPasswordExpire: { $gt: Date.now() }
    });

    if (!user) {
      return next(new ErrorHandler("Password reset token is invalid or has been expired", 400));
    } 
    // if user is found, set the new password
    if (req.body.password !== req.body.confirmPassword){
      return next(new ErrorHandler("Password does not match", 400));
    }

    //set the new password
    user.password = req.body.password;
    user.resetPasswordToken = undefined;
    user.resetPasswordExpire = undefined;
    await user.save();

    sendToken(user, 200, res)
    //res.status(200).json({ success: true, message: "Password reset successful" });
      
})


// get currently logged in user => /api/v1/me
 exports.getUserProfile = catchAsyncErrors(async (req, res, next) => {
    const user = await User.findById(req.user.id);
    res.status(200).json({ 
      success: true, 
      user 
    });
})



// update / change password  /api/v1/password/update
exports.updatePassword = catchAsyncErrors(async (req, res, next) => {
    const user = await User.findById(req.user.id).select('+password');
    // check if the old password is correct
    const isPasswordMatch = await user.comparePassword(req.body.oldPassword);
    if (!isPasswordMatch) {
      return next(new ErrorHandler("Old password is incorrect", 401));
    }
    // set the new password
    user.password = req.body.newPassword;
    await user.save();

    sendToken(user, 200, res)
})


//logout the user => /api/v1/logout
exports.logoutUser= catchAsyncErrors(async (req, res, next) => {
    res.cookie("token", null, { 
      expires: new Date(Date.now()),
      httpOnly: true  // only the client-side can access this cookie
    });
    res.status(200).json({ 
      success: true, 
      message: "User logged out" 
    });
})


// Admin routes

// get all users => /api/v1/admin/users
exports.getAllUsers = catchAsyncErrors(async (req, res, next) => {
    const users = await User.find();
    res.status(200).json({ 
      success: true, 
      users 
    });

})

// get user details => /api/v1/admin/user/:id
exports.getUserDetails = catchAsyncErrors(async (req, res, next) => {
  const user = await User.findById(req.params.id);
  // check if user exists or not
  if (!user) {
    return next(new ErrorHandler("User not found", 404));
  }
  // if user exists then return it
  res.status(200).json({
    success: true,
    user
  });
})

// Delete user => /api/v1/admin/user/:id
exports.deleteUser = catchAsyncErrors(async (req, res, next) => {
  const user = await User.findById(req.params.id);
  // check if user exists or not
  if (!user) {
    return next(new ErrorHandler("User not found", 404));
  }
  // if user exists then delete it
  await user.deleteOne();
  // if user deleted then return it
  res.status(200).json({
    success: true,
    user
  });
})
