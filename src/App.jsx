import React from "react";
import {Routes, Route} from "react-router-dom";
import ProductList from "./components/ProductList";
import ProductDetail from ".components/ProductDetail";

const App = () => {
  return (
    <div className="min-h-screen bg-gray-100">
      <div className="max-w-6x1 mx-auto px-4 py-6">
        <h1 className="text-3x1 font-bold text-center mb-6">Fake Store</h1>
        <Routes>
          <Route path="/" element={<ProductList />} />
          <Route path="/product/id:id" element={<ProductDetail />} />
        </Routes>
      </div>
    </div>
  );
};

export default App;