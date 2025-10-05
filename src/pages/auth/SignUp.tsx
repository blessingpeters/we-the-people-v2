import React, { useState } from 'react'
import WLogo from '../../components/common/WLogo'
import { Input } from '../../components/common/Input'
import { Button } from '../../components/common/Button'
import { FcGoogle } from 'react-icons/fc'
import { FaApple, FaFacebook } from 'react-icons/fa'

type SignUpStep = 'initial' | 'create-account' | 'otp' | 'interests'
type OtpType = string[]

const SignUp: React.FC = () => {
  const [currentStep, setCurrentStep] = useState<SignUpStep>('initial')
  const [formData, setFormData] = useState({
    email: 'johndoe@gmail.com',
    phone: '',
    fullName: '',
    dateOfBirth: '',
    password: '',
    otp: ''
  })
  const [otp, setOtp] = useState<OtpType>(new Array(6).fill(""))

  const socialButtons = [
    { icon: <FcGoogle size={24} />, label: 'Google', color: 'text-gray-700' },
    { icon: <FaFacebook size={24} />, label: 'Facebook', color: 'text-[#3D8BFF]' },
    { icon: <FaApple size={24} />, label: 'Apple', color: 'text-black' },
  ]

  interface PasswordRequirement {
    test: (password: string) => boolean;
    text: string;
  }

  const passwordRequirements: PasswordRequirement[] = [
    {
      test: (password) => password.length >= 8,
      text: "Minimum 8 characters"
    },
    {
      test: (password) => /[a-zA-Z]/.test(password),
      text: "One letter (a-z or A-Z)"
    },
    {
      test: (password) => /\d/.test(password),
      text: "One number (0-9)"
    }
  ];

  const renderInitialStep = () => (
    <>
      <h3 className="text-lg md:text-2xl font-bebas tracking-wider">
        Engage in Civic Conversations Be in the know
      </h3>

      <span className="text-sm block">
        Already a Member? <a href="/login" className="text-[#3D8BFF]">login</a>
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

      <form className="space-y-4" onSubmit={(e) => {
        e.preventDefault()
        setCurrentStep('create-account')
      }}>
        <Input
          label="Email Address"
          id="email"
          type="email"
          placeholder="john@example.com"
          required
          value={formData.email}
          onChange={(e) => setFormData({ ...formData, email: e.target.value })}
        />
        <Input
          label="Phone Number"
          id="phone"
          type="tel"
          placeholder="Enter Phone Number"
          required
          value={formData.phone}
          onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
        />
        <Button type="submit" className="w-full !bg-primary !text-white">
          Continue
        </Button>
      </form>
    </>
  )

  const renderCreateAccount = () => (
    <>
      <h3 className="text-lg md:text-2xl font-bebas tracking-wider">
        Create Your Account
      </h3>
      <p className="text-sm text-gray-500">Please fill in your details</p>

      <form className="space-y-4" onSubmit={(e) => {
        e.preventDefault()
        setCurrentStep('otp')
      }}>
        <Input
          label="Full Name"
          id="fullName"
          type="text"
          placeholder="John Doe"
          required
          value={formData.fullName}
          onChange={(e) => setFormData({ ...formData, fullName: e.target.value })}
        />
        <div className="space-y-2">
          <label className="block text-sm text-left">Date of Birth</label>
          <input
            type="date"
            className="w-full rounded-xl border p-2"
            required
            value={formData.dateOfBirth}
            onChange={(e) => setFormData({ ...formData, dateOfBirth: e.target.value })}
          />
        </div>
        <div className="space-y-2">
          <Input
            label="Create Password"
            id="password"
            type="password"
            required
            value={formData.password}
            onChange={(e) => setFormData({ ...formData, password: e.target.value })}
          />
          <div className="flex gap-2 text-[11px] text-neutral-400">
            {passwordRequirements.map(({ test, text }, index) => (
              <div key={index} className="flex items-center gap-1">
                <div className={`w-2 h-2 rounded-full ${
                  test(formData.password) ? 'bg-primary' : 'bg-[#EDEDEE]'
                }`} />
                <span>{text}</span>
              </div>
            ))}
          </div>
        </div>
        <Button type="submit" className="w-full !bg-primary !text-white">
          Continue
        </Button>
      </form>
    </>
  )

  const renderOtpStep = () => {
    const handleOtpChange = (element: HTMLInputElement, index: number) => {
      if (isNaN(Number(element.value))) return false;

      setOtp([...otp.map((d, idx) => (idx === index ? element.value : d))]);

      if (element.value !== "" && index < 5) {
        const nextInput = element.nextElementSibling as HTMLInputElement;
        nextInput?.focus();
      }
    };

    const handleBackspace = (e: React.KeyboardEvent<HTMLInputElement>, index: number) => {
      if (e.key === "Backspace" && !otp[index] && index > 0) {
        // Focus previous input on backspace
        const prevInput = e.currentTarget.previousElementSibling as HTMLInputElement;
        prevInput?.focus();
      }
    };

    return (
      <>
        <h3 className="text-lg md:text-2xl font-bebas tracking-wider">
          Verify Your Email Address
        </h3>
        <p className="text-sm text-gray-500">
          Enter the 6 digits code sent to <span className="text-[#3D8BFF]">{formData.email}</span>
        </p>

        <form className="space-y-6" onSubmit={(e) => {
          e.preventDefault();
          const otpValue = otp.join("");
          setFormData({ ...formData, otp: otpValue });
          setCurrentStep('interests');
        }}>
          <div className="flex justify-between gap-2">
            {otp.map((digit, index) => (
              <input
                key={index}
                type="text"
                maxLength={1}
                value={digit}
                onChange={(e) => handleOtpChange(e.target, index)}
                onKeyDown={(e) => handleBackspace(e, index)}
                className="w-full aspect-square max-w-[48px] text-center rounded-2xl bg-[#8D8D8D26] border border-border-light focus:border-primary focus:ring-1 focus:ring-primary outline-none text-lg font-medium"
              />
            ))}
          </div>



          <div className="text-sm text-center space-x-1 mt-20">
            <span className="text-gray-500">Didn't get an email?</span>
            <button
              type="button"
              className="text-[#3D8BFF] hover:underline"
              onClick={() => {}}
            >
              Resend in 0:17
            </button>
          </div>
          <Button type="submit" className="w-full !bg-primary !text-white">
            Verify
          </Button>
        </form>
      </>
    );
  }

  const renderContent = () => {
    switch (currentStep) {
      case 'initial':
        return renderInitialStep()
      case 'create-account':
        return renderCreateAccount()
      case 'otp':
        return renderOtpStep()
      case 'interests':
        window.location.href = '/select-interests'
        return null
      default:
        return renderInitialStep()
    }
  }

  return (
    <div className="flex flex-col items-center justify-center text-center relative">
      <WLogo className="text-primary" />
      <div className="space-y-5 w-full max-w-md mt-6">
        {renderContent()}
      </div>
      <p className="text-xs text-gray-500 mt-6">
          By continuing, you agree to the{' '}
          <a href="/terms" className="text-[#3D8BFF]">Terms of Service</a> and{' '}
          <a href="/privacy" className="text-[#3D8BFF]">Privacy Policy</a>, including{' '}
          <a href="/cookies" className="text-[#3D8BFF]">Cookie Use</a>.
        </p>
    </div>
  )
}

export default SignUp