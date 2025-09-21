import React, { useState } from 'react'

const Nav = () => {
    const [menuOpen, setMenuOpen] = useState(false);
    const navLinks = ["Home", "Bag", "Sneakers", "Belt", "Contact"];

    return (
        <nav className="w-full bg-white shadow-sm px-2 sm:px-6 lg:px-12">
            <div className="flex items-center justify-between py-3">
                <div className='flex items-center'>
                    <div className='relative overflow-hidden h-12 w-14 sm:h-16 sm:w-18'>
                        <svg className='absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2' width="51" height="44" viewBox="0 0 51 44" fill="none" xmlns="http://www.w3.org/2000/svg">
                            <rect width="51" height="44" rx="16" fill="#40BFFF" />
                        </svg>
                        <svg className='absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2' width="23" height="20" viewBox="0 0 23 20" fill="none" xmlns="http://www.w3.org/2000/svg">
                            <path fillRule="evenodd" clipRule="evenodd" d="M22.0035 8.27152C23.11 9.22613 23.11 10.7739 22.0035 11.7285L13.5035 19.0618C12.397 20.0164 10.603 20.0164 9.49653 19.0618L0.996534 11.7285C-0.10995 10.7739 -0.10995 9.22613 0.996534 8.27152L9.49653 0.938184C10.603 -0.0164309 12.397 -0.0164308 13.5035 0.938184L22.0035 8.27152ZM11.5 6.12363L7.00694 10L11.5 13.8764L15.9931 10L11.5 6.12363Z" fill="white" />
                        </svg>
                    </div>
                    <h1 className='text-[#22262A] font-bold text-xl sm:text-2xl ml-2'>E-Comm</h1>
                </div>
              

                <div className="flex sm:hidden">
                    <button onClick={() => setMenuOpen(!menuOpen)} className="p-2 focus:outline-none">
                        <svg width="28" height="28" fill="none" stroke="#22262A" strokeWidth="2" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" d="M4 6h16M4 12h16M4 18h16" />
                        </svg>
                    </button>
                </div>

                
                <div className="hidden sm:flex gap-10 items-center">
                    {navLinks.map((elem, idx) => (
                        <div key={idx}>
                            <h5
                                className={`uppercase text-sm tracking-wider ${elem === "Home" ? 'text-[#33A0FF]' : ''} cursor-pointer hover:text-[#33A0FF] transition`}
                            >
                                {elem}
                            </h5>
                        </div>
                    ))}
                </div>
                <div className='flex gap-2 sm:gap-4 items-center'>
                    <svg width="20" height="17" viewBox="0 0 20 17" fill="none" xmlns="http://www.w3.org/2000/svg">
                        <path d="M7.59404 15.6958C7.88463 15.6958 8.12021 15.4996 8.12021 15.2575C8.12021 15.0155 7.88463 14.8193 7.59404 14.8193C7.30344 14.8193 7.06787 15.0155 7.06787 15.2575C7.06787 15.4996 7.30344 15.6958 7.59404 15.6958Z" fill="#22262A" stroke="#22262A" strokeWidth="2" strokeMiterlimit="10" strokeLinecap="round" strokeLinejoin="round" />
                        <path d="M14.9604 15.6958C15.251 15.6958 15.4865 15.4996 15.4865 15.2575C15.4865 15.0155 15.251 14.8193 14.9604 14.8193C14.6698 14.8193 14.4342 15.0155 14.4342 15.2575C14.4342 15.4996 14.6698 15.6958 14.9604 15.6958Z" fill="#22262A" stroke="#22262A" strokeWidth="2" strokeMiterlimit="10" strokeLinecap="round" strokeLinejoin="round" />
                        <path d="M1.80627 1.67083H3.91094L6.01561 12.1896H16.539L18.6436 4.30052H4.96328" stroke="#22262A" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                    </svg>
                    <h5 className="hidden sm:block">Items</h5>
                    <h5 className='font-normal text-[#474747e0] hidden sm:block'>$0.00</h5>
                </div>
            </div>

           
            {menuOpen && (
                <div className="sm:hidden flex flex-col gap-2 items-center bg-white py-2 shadow rounded">
                    {navLinks.map((elem, idx) => (
                        <div key={idx}>
                            <h5
                                className={`uppercase text-sm tracking-wider ${elem === "Home" ? 'text-[#33A0FF]' : ''} cursor-pointer hover:text-[#33A0FF] transition`}
                            >
                                {elem}
                            </h5>
                        </div>
                    ))}
                </div>
            )}
        </nav>
    )
}

export default Nav