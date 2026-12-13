const Product = require("../models/product");
const ErrorHandler = require("../utils/errorhandler");

const catchAsyncErrors = require("../middlewares/catchAsyncErrors");
const APIFeatures = require("../utils/apiFeatures");
const cloudinary = require("cloudinary");
//create a new product => /api/v1/admin/product/new

exports.newProduct = catchAsyncErrors(async (req, res, next) => {
  let images = [];
  if (typeof req.body.images === "string") {
    images.push(req.body.images);
  } 
  else {
    images = req.body.images;  
  }

  let imagesLink = [];
  try {
  for (let i = 0; i < images.length; i++) {
    const result = await cloudinary.v2.uploader.upload(images[i], {
      folder: "products",
    });
    imagesLink.push({
      public_id: result.public_id,
      url: result.secure_url,
    });
  }
} catch (error) {
  console.error("Error uploading images to Cloudinary:", error);
  return next(new ErrorHandler("Error uploading images", 500));
}
  req.body.images = imagesLink;
  req.body.user = req.user.id;

  const product = await Product.create(req.body);
  // check if product is created or not
  res.status(201).json({
    success: true,
    product,
  });
});

//get all products => /api/v1/products?keyword=shirt
exports.getProducts = catchAsyncErrors(async (req, res, next) => {
  const resPerPage = 8;
  const productCount = await Product.countDocuments();

  const apiFeatures = new APIFeatures(Product.find(), req.query)
    .search()
    .filter()
    .pagination(resPerPage);

  const products = await apiFeatures.query;
  // count the number of products
  res.status(200).json({
    success: true,
    productCount,
    products,
  });
});

//get all products (for Admin) => /api/v1/admin/products
exports.getAdminProducts = catchAsyncErrors(async (req, res, next) => {
  const products = await Product.find();
  // count the number of products
  res.status(200).json({
    success: true,
    products,
  });
});

//get a single product => /api/v1/product/:id
exports.getSingleProduct = catchAsyncErrors(async (req, res, next) => {
  const product = await Product.findById(req.params.id);
  // check if product exists or not
  if (!product) {
    return next(new ErrorHandler("Product not found", 404));
  }
  // if product exists then return it
  res.status(200).json({
    success: true,
    product,
  });
});

//update a product => /api/v1/admin/product/:id

exports.updateProduct = catchAsyncErrors(async (req, res, next) => {
  // find the product and update it
  let product = await Product.findById(req.params.id);

  // check if product exists or not
  if (!product) {
    return next(new ErrorHandler("Product not found", 404));
  }
  // if product exists then update it
  product = await Product.findByIdAndUpdate(req.params.id, req.body, {
    new: true,
    runValidators: true,
    useFindAndModify: false,
  });
  // if product exists then return it
  res.status(200).json({
    success: true,
    product,
  });
});

// delete a product => /api/v1/admin/product/:id

exports.deleteProduct = catchAsyncErrors(async (req, res, next) => {
  // find the product and delete it
  const product = await Product.findById(req.params.id);

  // check if product exists or not
  if (!product) {
    return next(new ErrorHandler("Product not found", 404));
  }
  // if product exists then delete it
  await product.deleteOne();

  // if product exists then return it
  res.status(200).json({
    success: true,
    message: "Product deleted successfully",
  });
});
