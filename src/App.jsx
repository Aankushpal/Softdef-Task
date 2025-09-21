import React from 'react'
import Sidebar from './components/sidebar/Sidebar'
import Nav from './components/navbar/Nav'
import Footer from './components/footer/footer'
import ProductCard from './components/product/ProductCard'
import ShopPage from './components/product/Hero'


const App = () => {
    return (
        <>
            <Nav/>
            <div className='w-full bg-[#dadada9a] h-[.15vw]'></div>
            <div className='flex justify-between min-h-screen w-full overflow-hidden'>
                <Sidebar/>
                <ProductCard/>
            </div>
            <Footer/>
        </>
    )
}

export default App