// Sidebar.js
import React, { useEffect } from "react";
import { Link } from "react-router-dom";
import { useSelector, useDispatch } from "react-redux";
import { getSidebarStatus, setSidebarOff } from "../../store/sidebarSlice";
import {
  fetchAsyncCategories,
  getAllCategories,
} from "../../store/categorySlice";
import "./Sidebar.scss";

const Sidebar = () => {
  const dispatch = useDispatch();
  const isSidebarOn = useSelector(getSidebarStatus);
  const categories = useSelector(getAllCategories);

  useEffect(() => {
    dispatch(fetchAsyncCategories());
  }, [dispatch]);

  // استبعاد أي تصنيف يحتوي على كلمة "women"
  const filteredCategories = categories?.filter(
    (category) => !category.name.toLowerCase().includes("women")
  );

  return (
    <aside className={`sidebar ${isSidebarOn ? "hide-sidebar" : ""}`}>
      <button
        type="button"
        className="sidebar-hide-btn"
        onClick={() => dispatch(setSidebarOff())}
      >
        <i className="fas fa-times"></i>
      </button>

      <div className="sidebar-cnt">
        <div className="cat-title fs-17 text-uppercase fw-6 ls-1h">
          All Categories
        </div>

        <ul className="cat-list">
          {filteredCategories?.map((category, idx) => (
            <li key={idx}>
              <Link
                to={`/category/${encodeURIComponent(category.name)}`}
                className="cat-list-link text-capitalize"
                onClick={() => dispatch(setSidebarOff())} // هنا خلي الـ onClick على Link
              >
                {category.name.replace("-", " ")}
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </aside>
  );
};

export default Sidebar;
