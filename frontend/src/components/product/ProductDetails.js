import React, { Fragment, useEffect, useState, useRef } from "react";
import { Carousel } from "react-bootstrap";
import Loader from "../layout/loader.js";
import MetaData from "../layout/MetaData";
import { useDispatch, useSelector } from "react-redux";
import { getProductDetails, clearErrors } from "../../actions/productActions";
import { useParams } from "react-router-dom";
import { useAlert } from "react-alert";
import { addItemToCart } from "../../actions/cartActions";

const ProductDetails = () => {
  const [quantity, setQuantity] = useState(1); // Initialisez avec une valeur par défaut
  const countRef = useRef(null); // Utilisez useRef pour accéder à l'élément d'entrée
  const dispatch = useDispatch();
  const alert = useAlert();

  const { loading, error, product } = useSelector((state) => state.productDetails);
  const { id } = useParams();

  useEffect(() => { 
    dispatch(getProductDetails(id));
    if (error) {
      alert.error(error);
      dispatch(clearErrors());
    }
  }, [dispatch, alert, error, id]);

  const addToCart = () => {
    dispatch(addItemToCart(id, quantity));
    alert.success("Item added to cart");
  }  
  

  const increaseQty = () => {
    const count = countRef.current;

    if (!count || isNaN(count.valueAsNumber)) {
      console.error("La valeur de 'count' n'est pas un nombre valide");
      return;
    }

    if (count.valueAsNumber >= product.stock) return;
    const qty = count.valueAsNumber + 1;
    setQuantity(qty);
  };

  const decreaseQty = () => {
    const count = countRef.current;

    if (!count || isNaN(count.valueAsNumber)) {
      console.error("La valeur de 'count' n'est pas un nombre valide");
      return;
    }

    if (count.valueAsNumber <= 1) return;
    const qty = count.valueAsNumber - 1;
    setQuantity(qty);
  };

  return (
    <Fragment>
      {loading ? (
        <Loader />
      ) : (  
        <Fragment> 
            <MetaData title={"Product Detail"} />
          <div className="row f-flex justify-content-around">
            <div className="col-12 col-lg-5 img-fluid" id="product_image">
              <Carousel pause="hover">
                {product.images &&
                  product.images.map((image) => (
                    <Carousel.Item key={image.public_id}>
                      <img className="d-block w-100" src={image.url} alt={product.title} />
                    </Carousel.Item>
                  ))}
              </Carousel>
            </div>
            <div className="col-12 col-lg-5 mt-5">
              <h3>{product.name}</h3>
              <p id="product_id">Product # {product._id}</p>

              <hr />

              <div className="rating-outer">
                <div className="rating-inner" style={{ width: `${(product.ratings / 5) * 100}%` }}></div>
              </div>
              <span id="no_of_reviews">({product.numOfReviews} Reviews)</span>

              <hr />

              <p id="product_price">${product.price}</p>
              <div className="stockCounter d-inline">
                <span className="btn btn-danger minus" onClick={decreaseQty}>
                  -
                </span>

                <input
                  type="number"
                  className="form-control count d-inline"
                  value={quantity}
                  readOnly
                  ref={countRef} // Référence à l'élément d'entrée
                />

                <span className="btn btn-primary plus" onClick={increaseQty}>
                  + 
                </span>
              </div>
              <button type="button" id="cart_btn" className="btn btn-primary d-inline ml-4" 
              disabled={product.stock === 0 } onClick={addToCart}>
                Add to Cart
              </button>

              <hr />

              <p>
                Status:{" "}
                <span id="stock_status" className={product.stock > 0 ? "greenColor" : "redColor"}>
                  {product.stock > 0 ? "In Stock" : "Out Of Stock"}
                </span>
              </p>

              <hr />

              <h4 className="mt-2">Description:</h4>
              <p>{product.description}</p>
              <hr />

              <button
                id="review_btn"
                type="button"
                className="btn btn-primary mt-4"
                data-toggle="modal"
                data-target="#ratingModal"
              >
                Submit Your Review
              </button>

              <div className="row mt-2 mb-5">
                <div className="rating w-50">
                  <div
                    className="modal fade"
                    id="ratingModal"
                    tabIndex="-1"
                    role="dialog"
                    aria-labelledby="ratingModalLabel"
                    aria-hidden="true"
                  >
                    <div className="modal-dialog" role="document">
                      <div className="modal-content">
                        <div className="modal-header">
                          <h5 className="modal-title" id="ratingModalLabel">
                            Submit Review
                          </h5>
                          <button type="button" className="close" data-dismiss="modal" aria-label="Close">
                            <span aria-hidden="true">&times;</span>
                          </button>
                        </div>
                        <div className="modal-body">
                          <ul className="stars">
                            <li className="star">
                              <i className="fa fa-star"></i>
                            </li>
                            <li className="star">
                              <i className="fa fa-star"></i>
                            </li>
                            <li className="star">
                              <i className="fa fa-star"></i>
                            </li>
                            <li className="star">
                              <i className="fa fa-star"></i>
                            </li>
                            <li className="star">
                              <i className="fa fa-star"></i>
                            </li>
                          </ul>

                          <textarea name="review" id="review" className="form-control mt-3"></textarea>

                          <button
                            className="btn my-3 float-right review-btn px-4 text-white"
                            data-dismiss="modal"
                            aria-label="Close"
                          >
                            {" "}
                            Submit
                          </button>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </Fragment>
      )}
    </Fragment>
  );
};

export default ProductDetails;
