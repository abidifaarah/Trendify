import React, { Fragment, useEffect } from "react";
import { Link, useNavigate } from "react-router-dom";
import { MDBDataTable } from "mdbreact";

import MetaData from "../layout/MetaData";
import { useAlert } from "react-alert";

import { useDispatch, useSelector } from "react-redux";
import { getAdminProducts, clearErrors } from "../../actions/productActions";
import Loader from "../layout/loader";
import Sidebar from "./Sidebar";

const ProductsList = () => {
  const alert = useAlert();
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const { loading, error, products } = useSelector((state) => state.products);
  useEffect(() => {
    dispatch(getAdminProducts());
    if (error) {
      alert.error(error);
      dispatch(clearErrors());
    }
  }, [dispatch, alert, error]);

  const setProducts = () => {
    const data = {
      columns: [
        {
          label: "ID",
          field: "id",
          sort: "asc",
        },
        {
          label: "Name", 
          field: "name",
          sort: "asc",
        },
        {
          label: "Price",
          field: "price",
          sort: "asc",
        }, 
        {
          label: "Stock",
          field: "stock",
          sort: "asc",
        },
        {
          label: "Actions",
          field: "actions",
        },
      ],
      rows: [],
    };

    if (Array.isArray(products)) {
      products.forEach(product => {
        data.rows.push({
          id: product._id,
          name: product.name,
          price: `$${product.price}`,
          stock: product.stock,
          actions: (
            <Fragment>
              <Link
                to={`/admin/products/${product._id}`}
                className="btn btn-primary py-1 px-2"
              >
                <i className="fa fa-pencil"></i>
              </Link>
              <button className="btn btn-danger py-1 px-2 ml-2">
                <i className="fa fa-trash"></i>
              </button>
            </Fragment>
          ),
        });
      });
    } else {
      console.error('Products is not an array:', products);
    }
    console.log('Data for MDBDataTable:', data);
    return data;
  };
  return (
    <Fragment>
      <MetaData title="Products List" />
      <div className="row">
        <div className="col-12 col-md-2">
          <Sidebar />
        </div>
        <div className="col-12 col-md-10">
          <Fragment>
            <h1 className="my-5"> All Products</h1>
            {loading ? 
              <Loader />
            : (
              <MDBDataTable
                data={setProducts()}
                className="px-3"
                striped
                bordered
                hover
              />)
            }
          </Fragment>
        </div>
      </div>
    </Fragment>
  );
};

export default ProductsList;
