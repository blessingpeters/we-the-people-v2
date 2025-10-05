import React from 'react'
import WLogo from '../components/common/WLogo';
import { Link } from 'react-router-dom';

interface AuthLayoutProps {
  children: React.ReactNode;
}

const AuthLayout: React.FC<AuthLayoutProps> = ({ children }) => {
  return (
    <div className="relative min-h-screen font-grotesk bg-[#F9FAFB]">
      <nav className="">
        <div className="container mx-auto flex justify-between items-center py-4 max-sm:px-4 p-0">
          <div className="flex items-center gap-2 text-primary">
            <WLogo className="p-3 h-13 border border-primary rounded-lg" />
            <p className="text-sm md:text-lg text-nowrap font-semibold font-grotesk">We The People</p>
          </div>
          <Link to="/login" className="bg-primary text-white text-sm rounded-full p-2.5 px-6  w-max lg:w-50 text-center">
            Login
          </Link>
        </div>
      </nav>
      <div className="container mx-auto bg-white rounded-3xl shadow-md mt-10 p-8 py-10 max-w-md">
        {children}
      </div>
    </div>
  )
}

export default AuthLayout
