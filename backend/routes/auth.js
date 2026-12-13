const express = require('express');
const router = express.Router();

// import routes 
const { 
    registerUser, 
    loginUser, 
    forgotPassword, 
    resetPassword, 
    getUserProfile,
    updatePassword, 
    logoutUser,
    getAllUsers,
    getUserDetails,
    deleteUser
}= require('../controllers/authController');
const { isAuthenticatedUser , authorizeRoles} = require('../middlewares/auth');
router.route('/register').post(registerUser);
router.route('/login').post(loginUser);

router.route('/password/forgot').post(forgotPassword);
router.route('/password/reset/:token').put(resetPassword);
router.route('/me').get(isAuthenticatedUser, getUserProfile);
router.route('/password/update').put(isAuthenticatedUser, updatePassword);


router.route('/logout').post(logoutUser);
router.route('/admin/users').get(isAuthenticatedUser, authorizeRoles('admin'), getAllUsers);
router.route('/admin/user/:id')
    .get(isAuthenticatedUser, authorizeRoles('admin'), getUserDetails)
    .delete(isAuthenticatedUser, authorizeRoles('admin'), deleteUser);




module.exports= router;