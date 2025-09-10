import React, { useEffect } from 'react';
import "./HomePage.scss";
import HeaderSlider from "../../components/Slider/HeaderSlider";
import { useSelector, useDispatch } from 'react-redux';
import { getAllCategories } from '../../store/categorySlice';
import ProductList from "../../components/ProductList/ProductList";
import { fetchAsyncProducts, getAllProducts, getAllProductsStatus } from '../../store/productSlice';
import Loader from "../../components/Loader/Loader";
import { STATUS } from '../../utils/status';

const HomePage = () => {
  const dispatch = useDispatch();
  const categories = useSelector(getAllCategories) || [];
  const products = useSelector(getAllProducts);
  const productStatus = useSelector(getAllProductsStatus);

  useEffect(() => {
    dispatch(fetchAsyncProducts(50));
  }, [dispatch]);

  // 🎲 توليد منتجات عشوائية
  const getRandomProducts = (list) => {
    const shuffled = [...list].sort(() => 0.5 - Math.random());
    return shuffled.slice(0, 12);
  };

  // 🧠 دالة لتحديد اسم الكاتيجوري
  const getCategoryName = (cat) => {
    if (!cat) return "";
    if (typeof cat === "string") return cat;
    if (typeof cat === "object") return cat.name || cat.slug || "";
    return "";
  };

  // 🧩 دالة ترجع المنتجات الخاصة بكل كاتيجوري
  const getProductsByCategory = (cat) => {
    const name = getCategoryName(cat).toLowerCase();
    return products.filter(
      (product) => product.category?.toLowerCase() === name
    );
  };

  // 🌀 المنتجات العشوائية
  const randomProducts = getRandomProducts(products);

  return (
    <main>
      <div className="slider-wrapper">
        <HeaderSlider />
      </div>

      <div className="main-content bg-whitesmoke">
        <div className="container">
          <div className="categories py-5">

            {/* 🛒 عرض كل المنتجات */}
            <div className="categories-item">
              <div className="title-md">
                <h3>See our products</h3>
              </div>
              {productStatus === STATUS.LOADING ? (
                <Loader />
              ) : (
                <ProductList products={randomProducts} />
              )}
            </div>

            {/* 🏷 عرض الكاتيجوريات باستثناء النساء */}
            {categories
              .filter(
                (cat) => getCategoryName(cat).toLowerCase() !== "women"
              )
              .map((cat, idx) => {
                const categoryName = getCategoryName(cat);
                const categoryProducts = getProductsByCategory(cat);

                // ✅ تجاهل أي كاتيجوري فاضية
                if (!categoryProducts.length) return null;

                return (
                  <div className="categories-item" key={idx}>
                    <div className="title-md">
                      <h3>{categoryName}</h3>
                    </div>
                    {productStatus === STATUS.LOADING ? (
                      <Loader />
                    ) : (
                      <ProductList products={categoryProducts} />
                    )}
                  </div>
                );
              })}
          </div>
        </div>
      </div>
    </main>
  );
};

export default HomePage;
