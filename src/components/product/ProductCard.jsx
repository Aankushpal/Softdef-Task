import React, { useContext, useState } from "react";
import contextData from "../../context/CreateContext";
import Hero from "./Hero";
import { Star } from "lucide-react"; // ⭐ Import Star icon

const ProductCard = () => {
  const { filteredData, isUnique } = useContext(contextData);
    const {
      data,
      selectedColor,
      selectedBrand,
      selectedPrice,
      clearColorFilter,
      clearBrandFilter,
      clearPriceFilter,
    } = useContext(contextData);

  const [currentPage, setCurrentPage] = useState(1);
  const [sortBy, setSortBy] = useState('name');
  const [productsPerPage, setProductsPerPage] = useState(8);

  // Sorting logic
  const getSortedData = (arr) => {
    if (sortBy === 'name-asc') {
      return [...arr].sort((a, b) => a.productName.localeCompare(b.productName));
    }
    if (sortBy === 'name-desc') {
      return [...arr].sort((a, b) => b.productName.localeCompare(a.productName));
    }
    return arr;
  };

  const totalPages = Math.ceil((isUnique ? filteredData.length : data.length) / productsPerPage);
  const indexOfLastProduct = currentPage * productsPerPage;
  const indexOfFirstProduct = indexOfLastProduct - productsPerPage;
  let baseArr = isUnique ? filteredData : data;
  // Color filter
  if (selectedColor) {
    baseArr = baseArr.filter((item) => {
      // Try to match color in productName, description, or a color property if present
      // For demo, match color in productName or description
      return (
        (item.productColor && item.productColor === selectedColor) ||
        (item.productName && item.productName.toLowerCase().includes(selectedColor.toLowerCase())) ||
        (item.description && item.description.toLowerCase().includes(selectedColor.toLowerCase()))
      );
    });
  }
    // Filter products by selected color, price, and brand
    let filteredProducts = data;
    if (selectedColor) {
      filteredProducts = filteredProducts.filter(product => product.color === selectedColor);
    }
    if (selectedPrice) {
      filteredProducts = filteredProducts.filter(product => product.price <= selectedPrice);
    }
    if (selectedBrand) {
      filteredProducts = filteredProducts.filter(product => product.brand === selectedBrand);
    }
  const sortedArr = getSortedData(baseArr);
  const currentProducts = sortedArr.slice(indexOfFirstProduct, indexOfLastProduct);
  const renderArr = currentProducts;

  const handlePageChange = (pageNumber) => {
    window.scrollTo({ top: 0, behavior: "smooth" });
    setCurrentPage(pageNumber);
  };

  const handleSortChange = (e) => {
    setSortBy(e.target.value);
    setCurrentPage(1);
  };

  const handleShowChange = (e) => {
    setProductsPerPage(Number(e.target.value));
    setCurrentPage(1);
  };

  return (
    <div className="w-full p-2 md:p-4 flex flex-col transition-all duration-300">
      {/* Hero section remains at top */}
      <Hero />

      {/* Controls: total items, text, sort by, show */}
  <div className="w-full flex flex-row flex-wrap items-center justify-between gap-2 md:gap-6 mt-4 mb-4 bg-[#ececec] rounded p-2 md:p-4">
        <div className="flex items-center gap-2">
          <span className="font-semibold text-[#223263]">{isUnique ? filteredData.length : data.length}</span>
          <span className="text-[#223263]">items</span>
        </div>
        <div className="flex items-center gap-2">
          <label htmlFor="sortBy" className="font-medium text-[#223263]">Sort By:</label>
          <select
            id="sortBy"
            value={sortBy}
            onChange={handleSortChange}
            className="rounded border-2 px-2 py-1 cursor-pointer text-[#223263] bg-transparent border-[#fff] outline-none"
          >
            <option defaultValue={"Name"}>Name</option>
            <option value="name-asc">Name (A-Z)</option>
            <option value="name-desc">Name (Z-A)</option>
          </select>
        </div>
        <div className="flex items-center gap-2">
          <label htmlFor="show" className="font-medium text-[#223263]">Show:</label>
          <select
            id="show"
            value={productsPerPage}
            onChange={handleShowChange}
            className="rounded border-2 border-[#fff] cursor-pointer px-2 py-1 text-[#223263] bg-trans[arent"
          >
            <option value={4}>4</option>
            <option value={8}>8</option>
            <option value={12}>12</option>
            <option value={16}>16</option>
            <option value={20}>20</option>
          </select>
        </div>
      </div>
        <div className="flex flex-wrap gap-2 mb-4">
          {/* Color filter indicator */}
          {selectedColor && (
            <span className="px-2 py-1 bg-gray-200 rounded text-xs">Color: <span style={{ background: selectedColor }} className="inline-block w-3 h-3 rounded-full align-middle mr-1"></span> <button onClick={clearColorFilter} className="ml-1 text-red-500">Clear</button></span>
          )}
          {/* Price filter indicator */}
          {selectedPrice && (
            <span className="px-2 py-1 bg-gray-200 rounded text-xs">Price: ≤ ${selectedPrice} <button onClick={clearPriceFilter} className="ml-1 text-red-500">Clear</button></span>
          )}
          {/* Brand filter indicator */}
          {selectedBrand && (
            <span className="px-2 py-1 bg-gray-200 rounded text-xs">Brand: {selectedBrand} <button onClick={clearBrandFilter} className="ml-1 text-red-500">Clear</button></span>
          )}
        </div>

      {/* Responsive grid for product cards */}
      <div className="grid grid-cols-2 gap-4 sm:grid-cols-2 md:grid-cols-4 md:gap-2">
        {renderArr.length === 0 ? (
          <p className="col-span-1 sm:col-span-2 md:col-span-4 text-center text-gray-500 text-base md:text-lg">
            No products found
          </p>
        ) : (
          renderArr.map((elem, idx) => {
            const discountedPrice = (elem.productPrice * 0.76).toFixed(2);
            // Restore rating functionality: show full and half stars
            const rating = Math.floor(elem.productRating);
            const halfStar = elem.productRating % 1 >= 0.5;
            return (
              <div
                key={idx}
                className="my-2 relative cursor-pointer transition hover:scale-[1.02] overflow-hidden flex flex-col justify-between w-full md:w-fit p-2 bg-[#ececec] rounded"
              >
                <button className="absolute top-1 left-0 bg-[#FF4858] rounded text-[#FFFFFF] text-sm px-3 py-0.5">HOT</button>
                <div className="w-full h-40 sm:h-48 md:w-[17vw] md:h-[15vw] overflow-hidden mb-3 flex items-center justify-center">
                  <img
                    className="object-cover w-full h-full"
                    src={elem.productImage}
                    alt="Not found!"
                  />
                </div>
                <div>
                  <h5 className="text-[#223263] font-bold text-center">
                    {elem.productName}
                  </h5>
                  {/* ⭐ Rating Section */}
                  <div className="flex justify-center my-1">
                    {Array.from({ length: 5 }).map((_, i) => (
                      <Star
                        key={i}
                        size={16}
                        className={
                          i < rating
                            ? "text-yellow-400 fill-yellow-400"
                            : halfStar && i === rating
                              ? "text-yellow-300 fill-yellow-300"
                              : "text-gray-300"
                        }
                      />
                    ))}
                  </div>
                  <p className="text-center">
                    <span className="text-[#40BFFF] font-bold text-lg">
                      ${discountedPrice}
                    </span>
                    <span className="text-[#9098B1] text-sm ml-2">
                      <del>${elem.productPrice.toFixed(2)}</del>
                    </span>
                    <span className="text-[#FB7181] ml-2 font-semibold">
                      24% Off
                    </span>
                  </p>
                </div>
              </div>
            );
          })
        )}
      </div>

      {/* Pagination */}
      <div className="bg-[#ececec] py-1.5 mt-2 rounded">
        {!isUnique && (
          <div className="flex justify-center gap-2">
            {Array.from({ length: totalPages }, (_, idx) => (
              <button
                key={idx}
                onClick={() => handlePageChange(idx + 1)}
                className={`px-3 py-1 rounded cursor-pointer transition ${currentPage === idx + 1
                    ? "bg-[#40BFFF] text-white"
                    : "bg-transparent text-black"
                  }`}
              >
                {idx + 1}
              </button>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default ProductCard;
