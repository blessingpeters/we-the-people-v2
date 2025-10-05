import React from 'react'
import WLogo from '../../components/common/WLogo'
import { FcGoogle } from 'react-icons/fc'
import { FaFacebook, FaApple } from 'react-icons/fa'
import { Input } from '../../components/common/Input'
import { Button } from '../../components/common/Button'



const Login: React.FC = () => {
  return (
    <div className="flex flex-col items-center justify-center text-center relative">

      <WLogo className="text-primary" />

      <div className="space-y-5 w-full mt-6">

        <h3 className="text-lg md:text-2xl font-bebas tracking-wider">
          Engage in Civic Conversations Be in the know
        </h3>

        <span className="text-sm block">
          Don't have an account? <a href="/signup" className="text-[#3D8BFF]">Sign Up</a>
        </span>

        <div className="grid grid-cols-3 gap-2">
          {socialButtons.map(({ icon, label, color }) => (
            <button
              key={label}
              className={`flex items-center justify-center bg-white border border-[#f2f2f2] ${color} rounded-full p-2 hover:bg-gray-50 transition-colors`}
              aria-label={`Sign in with ${label}`}
            >
              {icon}
            </button>
          ))}
        </div>

        <div className="relative">
          <div className="absolute inset-0 flex items-center">
            <div className="w-full border-t border-gray-300"></div>
          </div>
          <div className="relative flex justify-center text-sm">
            <span className="px-2 bg-white text-[#767676]">OR</span>
          </div>
        </div>

        <form className="space-y-4">
          <Input
            label="Email Address"
            id="email"
            type="email"
            placeholder="John Doe"
            required
          />
          <Input
            label="Password"
            id="password"
            type="password"
            placeholder="Enter Password"
            required
          />
          <Button type="submit" disabled className="w-full !bg-primary !text-white mt-4">
            Continue
          </Button>

        </form>

        <p className="text-xs text-gray-500">
          By continuing, you agree to the{' '}
          <a href="/terms" className="text-[#3D8BFF]">Terms of Service</a> and{' '}
          <a href="/privacy" className="text-[#3D8BFF]">Privacy Policy</a>, including{' '}
          <a href="/cookies" className="text-[#3D8BFF]">Cookie Use</a>.
        </p>
      </div>
    </div>
  )
}

export default Login

const socialButtons = [
  { icon: <FcGoogle size={24} />, label: 'Google', color: 'text-gray-700' },
  { icon: <FaFacebook size={24} />, label: 'Facebook', color: 'text-[#3D8BFF]' },
  { icon: <FaApple size={24} />, label: 'Apple', color: 'text-black' },
]