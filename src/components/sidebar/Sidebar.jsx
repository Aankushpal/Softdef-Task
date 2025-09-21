import React, { useContext, useEffect, useState } from 'react'
import contextData from '../../context/CreateContext';
import { HiMenu } from 'react-icons/hi';

const Sidebar = () => {

  const [rangeValue, setRangeValue] = useState(12)
  const [menuOpen, setMenuOpen] = useState(false);

  const {
    data,
    uniqueData,
    setUniqueData,
    setFilteredData,
    setIsUnique,
    setSelectedColor,
    selectedColor,
    selectedBrand,
    setSelectedBrand,
    selectedPrice,
    setSelectedPrice,
    clearColorFilter,
    clearBrandFilter,
    clearPriceFilter,
  } = useContext(contextData)

  useEffect(() => {
    const uniqueArr = [];
    const traceBrand = {};

    for (let i = 0; i < data.length; i++) {
      let brand = data[i].brand;

      if (!traceBrand[brand]) {
        traceBrand[brand] = 1;
        uniqueArr.push({ ...data[i], count: 1 });
      } else {
        traceBrand[brand] += 1;

        const index = uniqueArr.findIndex((item) => item.brand === brand);
        if (index !== -1) {
          uniqueArr[index].count = traceBrand[brand];
        }
      }
    }

    setUniqueData(uniqueArr);
  }, [setUniqueData]);


  const checkData = (brand) => {
    const newData = data.filter((elem) => elem.brand === brand);
    setFilteredData(newData);
    setIsUnique(true);
    setSelectedBrand(brand);
  };


  const handleChange = (e) => {
    setRangeValue(e.target.value)
  }

  // Color filter handler
  const handleColorClick = (color) => {
    setSelectedColor(color);
    setIsUnique(false);
  };

  // Price filter handler
  const handlePriceChange = (e) => {
    setSelectedPrice(Number(e.target.value));
    setRangeValue(e.target.value);
    setIsUnique(false);
  };

  // Brand filter handler
  const handleBrandClick = (brand) => {
    setSelectedBrand(brand);
    setIsUnique(false);
  };

  return (
    <div className='w-full md:w-fit flex flex-col items-start'>
      {/* Menu Icon for mobile */}
      <button
        className='md:hidden m-4 p-2 rounded bg-[#ececec] flex items-center justify-center shadow'
        onClick={() => setMenuOpen((prev) => !prev)}
        aria-label='Toggle sidebar menu'
      >
        <HiMenu className='w-7 h-7 text-[#22262A]' />
      </button>

      {/* Sidebar content: show links if menuOpen or on desktop, else show icons only */}
      <div className={`flex flex-col md:block w-full md:w-60 transition-all duration-300 ${menuOpen ? 'block' : 'hidden'} md:block`}>
        {/* Hot Deals */}
        <div className='m-2 md:m-5 rounded bg-[#ececec] p-4'>
          <h1 className='text-[#22262A] text-lg md:text-xl font-semibold flex items-center gap-2'>
            <span role='img' aria-label='fire'>🔥</span> Hot Deals
          </h1>
          {uniqueData.map((elem, idx) => (
            <div key={idx}
              onClick={() => checkData(elem.brand)}
              className={`flex justify-between pr-4 md:pr-8 my-2 cursor-pointer px-2 py-1 rounded transition ${selectedBrand === elem.brand ? "text-[#33A0FF] font-semibold" : "hover:bg-gray-200"}`}
            >
              <p>{elem.brand}</p>
              <p>{elem.count}</p>
            </div>
          ))}
        </div>

        {/* Prices (range input) */}
        <div className='m-2 md:m-5 rounded bg-[#ececec] p-4'>
          <h1 className='text-[#22262A] text-sm md:text-regular font-semibold uppercase flex items-center gap-2'>
            <span role='img' aria-label='price'>💲</span> Prices
          </h1>
          <div className='flex justify-between my-4 items-center'>
            <p>Range:</p>
            <p>${rangeValue} - $1000</p>
          </div>
          <input
            className="w-full h-1.5 accent-blue-600 cursor-pointer"
            type="range"
            min="5"
            max="1000"
            value={rangeValue}
            onChange={handleChange}
          />
        </div>

        {/* Color (buttons) */}
        <div className='m-2 md:m-5 rounded bg-[#ececec] p-4'>
          <h1 className='text-[#22262A] text-sm md:text-regular font-semibold uppercase mb-3 flex items-center gap-2'>
            <span role='img' aria-label='palette'>🎨</span> Color
          </h1>
          <div className='flex flex-wrap gap-2 items-center'>
            <button className={`bg-[#006CFF] w-5 h-5 cursor-pointer hover:scale-[1.1] transition rounded-full ${selectedColor === '#006CFF' ? 'ring-2 ring-[#22262A]' : ''}`} onClick={() => handleColorClick('#006CFF')}></button>
            <button className={`bg-[#FC3E39] w-5 h-5 cursor-pointer hover:scale-[1.1] transition rounded-full ${selectedColor === '#FC3E39' ? 'ring-2 ring-[#22262A]' : ''}`} onClick={() => handleColorClick('#FC3E39')}></button>
            <button className={`bg-[#171717] w-5 h-5 cursor-pointer hover:scale-[1.1] transition rounded-full ${selectedColor === '#171717' ? 'ring-2 ring-[#22262A]' : ''}`} onClick={() => handleColorClick('#171717')}></button>
            <button className={`bg-[#FFF600] w-5 h-5 cursor-pointer hover:scale-[1.1] transition rounded-full ${selectedColor === '#FFF600' ? 'ring-2 ring-[#22262A]' : ''}`} onClick={() => handleColorClick('#FFF600')}></button>
            <button className={`bg-[#FF00B4] w-5 h-5 cursor-pointer hover:scale-[1.1] transition rounded-full ${selectedColor === '#FF00B4' ? 'ring-2 ring-[#22262A]' : ''}`} onClick={() => handleColorClick('#FF00B4')}></button>
          </div>
        </div>

        {/* Brands */}
        <div className='m-2 md:m-5 rounded bg-[#ececec] p-4'>
          <h1 className='text-[#22262A] text-lg md:text-xl font-semibold flex items-center gap-2'>
            <span role='img' aria-label='tag'>🏷️</span> Brands
          </h1>
          {uniqueData.map((elem, idx) => (
            <div onClick={() => handleBrandClick(elem.brand)} className={`flex justify-between pr-4 md:pr-8 my-4 md:my-6 cursor-pointer ${selectedBrand === elem.brand ? 'text-[#33A0FF] font-semibold' : 'hover:bg-gray-200'}`} key={idx}>
              <p>{elem.brand}</p>
              <p>{elem.count}</p>
            </div>
          ))}
          <button className='ml-2 px-2 py-1 text-xs bg-gray-200 rounded' onClick={clearBrandFilter}>Clear</button>
        </div>

        {/* More */}
        <div className='m-2 md:m-5 rounded bg-[#ececec] py-2 cursor-pointer'>
          <h1 className='text-[#22262A] text-lg md:text-xl text-center font-semibold uppercase flex items-center justify-center gap-2'>
            <span role='img' aria-label='more'>➕</span> More
          </h1>
        </div>
      </div>

      {/* Only icons when menu is closed on mobile, aligned columnwise */}
      {!menuOpen && (
        <div className='flex md:hidden flex-col gap-6 m-4 items-center'>
          <span role='img' aria-label='fire' className='text-2xl'>🔥</span>
          <span role='img' aria-label='price' className='text-2xl'>💲</span>
          <span role='img' aria-label='palette' className='text-2xl'>🎨</span>
          <span role='img' aria-label='tag' className='text-2xl'>🏷️</span>
          <span role='img' aria-label='more' className='text-2xl'>➕</span>
        </div>
      )}
    </div>
  )
}

export default Sidebar;