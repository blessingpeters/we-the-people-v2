import WLogo from "./WLogo";


type SpinnerSize = "sm" | "md" | "lg" | "xl";

interface LoadingSpinnerProps {
  size?: SpinnerSize;
  className?: string;
}

const LoadingSpinner = ({ size = "md", className = "" }: LoadingSpinnerProps) => {
  const sizeClasses: Record<SpinnerSize, string> = {
    sm: "h-4 w-4",
    md: "h-8 w-8", 
    lg: "h-12 w-12",
    xl: "h-16 w-16"
  }

  return (
    <div className={`flex items-center justify-center ${className}`}>
      <div
        className={`animate-ping ${sizeClasses[size]}`}
        role="status"
        aria-label="Loading"
      >
          <WLogo />
        <span className="sr-only">Loading...</span>
      </div>
    </div>
  )
}

// Full page loading component
export const PageLoading = () => (
  <div className="min-h-screen flex items-center justify-center bg-white">
      <LoadingSpinner size="xl" />
  </div>
)

export default LoadingSpinner