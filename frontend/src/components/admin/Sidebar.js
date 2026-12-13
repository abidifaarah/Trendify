import React, { useState } from 'react'
import { Link } from 'react-router-dom'

const Sidebar = () => {
  const [productSubmenuOpen, setProductSubmenuOpen] = useState(false);

  const toggleProductSubmenu = () => {
    setProductSubmenuOpen(!productSubmenuOpen);
  };

  return (
    <div className="sidebar-wrapper">
      <nav id="sidebar">
        <ul className="list-unstyled components">
          <li>
            <Link to="/dashboard"><i className="fa fa-tachometer"></i> Dashboard</Link>
          </li>

          <li>
            <Link to="#" onClick={toggleProductSubmenu} className={productSubmenuOpen ? 'active' : ''}>
              <i className="fa fa-product-hunt"></i> Products
              <i className={`fa fa-caret-down ${productSubmenuOpen ? 'rotate' : ''}`} style={{marginLeft: '5px'}}></i>
            </Link>
            <ul className={`list-unstyled ${productSubmenuOpen ? 'show' : 'collapse'}`} id="productSubmenu">
              <li>
                <Link to="/admin/products"><i className="fa fa-clipboard-list"></i> All</Link>
              </li>
              <li>
                <Link to="/admin/product/new"><i className="fa fa-plus"></i> Create</Link>
              </li>
            </ul>
          </li>

          <li>
            <Link to="/admin/orders"><i className="fa fa-shopping-basket"></i> Orders</Link>
          </li>

          <li>
            <Link to="/admin/users"><i className="fa fa-users"></i> Users</Link>
          </li>
        </ul>
      </nav>
    </div>
  )
}

export default Sidebar