import { createStore, combineReducers, applyMiddleware } from 'redux';
import { thunk } from 'redux-thunk';
import { composeWithDevTools } from 'redux-devtools-extension';
import {productsReducers, productDetailsReducer, newProductReducer} from './reducers/productReducers'; 
import { authReducer } from './reducers/userReducers';
import { cartReducer } from './reducers/cartReducers';
import { newOrderReducer, myOrdersReducer } from './reducers/orderReducers';
import Shipping from './components/cart/Shipping';

const reducer =  combineReducers({
    products : productsReducers, 
    productDetails : productDetailsReducer,
    newProduct : newProductReducer,
    auth : authReducer,
    cart : cartReducer,
    newOrder : newOrderReducer,
    myOrders : myOrdersReducer 
})

let initialState = {
    cart : {
        cartItems : localStorage.getItem('cartItems') 
        ? JSON.parse(localStorage.getItem('cartItems')) 
        : [],
        shippingInfo : localStorage.getItem ('shippingInfo')
        ? JSON.parse(localStorage.getItem('shippingInfo'))
        : {}
    }
}

const middleware = [thunk];
const store = createStore(reducer, initialState, composeWithDevTools(applyMiddleware(...middleware)));

export default store;