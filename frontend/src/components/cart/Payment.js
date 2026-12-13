import React, { Fragment, useEffect } from "react";
import MetaData from "../layout/MetaData";
import { useNavigate } from "react-router-dom";
import { useAlert } from "react-alert";
import { useDispatch, useSelector } from "react-redux";
import CheckoutSteps from "./CheckoutSteps";
import {
  useStripe,
  useElements,
  CardNumberElement,
  CardExpiryElement,
  CardCvcElement,
} from "@stripe/react-stripe-js";
import axios from "axios";
import { createOrder } from "../../actions/orderActions";

const options = {
    style : {
        base: {
          fontSize: "16px",
        },
        invalid: {
          color: "#9e2141",
        },
      },
    }

const Payment = () => {
  const navigate = useNavigate();
  const alert = useAlert();
  const dispatch = useDispatch();
  const stripe = useStripe();
  const elements = useElements();

  const { user } = useSelector(state => state.auth);
  const { shippingInfo, cartItems } = useSelector((state) => state.cart);
  useEffect(() => {}, []);

  const orderInfo = JSON.parse(sessionStorage.getItem('orderInfo'));
  const paymentData = {
    amount : Math.round(orderInfo.totalPrice * 100)
  };
  const order ={ 
    orderItems: cartItems, 
    shippingInfo, 
    itemsPrice: orderInfo.subTotal, 
    shippingPrice: orderInfo.shippingCost, 
    totalPrice: orderInfo.totalPrice, 
  };

  const submitHandler = async (e) =>{
    e.preventDefault();
    document.querySelector('#pay_btn').disabled = true;

    let res;
    try{
      const config = {
        headers: {
          'Content-Type': 'application/json',        
        } }
        res = await axios.post('/api/v1/payment/process', paymentData, config)


        const clientSecret = res.data.clientSecret;

        if(!stripe || !elements){
          return;
        }

        const result = await stripe.confirmCardPayment(clientSecret, {
          payment_method: {
            card: elements.getElement(CardNumberElement),
            billing_details: {
              name: user.name,
              email: user.email
            }
          }
        });
        if(result.error) {
          alert.error(result.error.message);
          document.querySelector('#pay_btn').disabled = false;

        }else{
          // the payment is processed or not
          if(result.paymentIntent.status === 'succeeded' ){
            // Create new order 
            order.paymentInfo = { 
              id: result.paymentIntent.id, 
              status: result.paymentIntent.status, 
            }; 
            dispatch(createOrder(order));
             navigate('/success');
          } else{
            alert.error('Failed to process payment');
          }
        }
      } catch(error){
        document.querySelector('#pay_btn').disabled = false;
      
        if (error.response && error.response.data) {
          alert.error(error.response.data.message);
        } else {
          alert.error('An error occurred while processing the payment.');
        }
      }
  }
  return (
    <Fragment>
      <MetaData title={"Payment"} />
      <CheckoutSteps shipping confirmOrder payment />
      <div className="row wrapper">
        <div className="col-10 col-lg-5">
          <form className="shadow-lg" onSubmit={submitHandler}>
            <h1 className="mb-4">Card Info</h1>
            <div className="form-group">
              <label htmlFor="card_num_field">Card Number</label>
              <CardNumberElement
                type="text"
                id="card_num_field"
                className="form-control"
                options={options}
              />
            </div>

            <div className="form-group">
              <label htmlFor="card_exp_field">Card Expiry</label>
              <CardExpiryElement
                type="text"
                id="card_exp_field"
                className="form-control"
                options={options}
              />
            </div>

            <div className="form-group">
              <label htmlFor="card_cvc_field">Card CVC</label>
              <CardCvcElement
                type="text"
                id="card_cvc_field"
                className="form-control"
                options={options}
              />
            </div>

            <button id="pay_btn" type="submit" className="btn btn-block py-3">
              Pay {`- ${orderInfo && orderInfo.totalPrice}`}
            </button>
          </form>
        </div>
      </div>
    </Fragment>
  );
};

export default Payment;
