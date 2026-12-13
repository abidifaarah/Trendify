import React, { Fragment, useEffect } from "react";
import MetaData from "./layout/MetaData";
import { useDispatch, useSelector } from "react-redux";
import { getAllProducts } from "../actions/productActions";
import Product from "./product/Product";
import Loader from "./layout/loader.js";
import { useAlert } from "react-alert";

const Home = () => {
  const categories = [
    "Blazers",
    "Sweatpants",
    "Shorts",
    "Skirts",
    "Dresses",
    "Sweaters",
    "Jackets",
    "Jeans",
    "T-Shirts",
  ];
  const alert = useAlert();
  const dispatch = useDispatch();
  const { loading, products, error, productCount } = useSelector(
    (state) => state.products
  );
  useEffect(() => {
    if (error) {
      return alert.error(error);
    }
    dispatch(getAllProducts());
  }, [dispatch, alert, error]);
  return (
    <Fragment>
      {loading ? (
        <Loader />
      ) : (
        <Fragment>
          <MetaData
            title="Home | E-Commerce Website"
            description="Latest products at affordable prices."
          />
          <h1 id="products_heading">Latest Products</h1>
          <section id="products" className="container mt-5">
            <div className="row">
              {products &&
                products.map((product) => (
                  <Product key={product._id} product={product}></Product>
                ))}
            </div>
          </section>
        </Fragment>
      )}
    </Fragment>
  );
};

export default Home;
