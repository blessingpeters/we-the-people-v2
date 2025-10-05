import { forwardRef } from "react";
import { cva, type VariantProps } from "class-variance-authority";
import clsx from "clsx";
import { LuLoader } from "react-icons/lu";



const buttonVariants = cva(
  "inline-flex items-center justify-center tracking-[0.05ch] transition-colors focus:outline-none rounded-md border disabled:cursor-not-allowed disabled:bg-neutral-100 disabled:border-neutral-100 disabled:text-neutral-300",
  {
    variants: {
      variant: {
        primary: "btn-primary",
        secondary: "btn-secondary",
        link: "rounded-none border-b border-black bg-transparent border-t-0 border-l-0 border-r-0",
        ghost: "bg-transparent border-none rounded-none",
        outline: "btn-primary border border-primary",
        outlined:
          "border bg-transparent text-dark border-secondary hover:border-primary focus:border-primary",
      },
      size: {
        default: "py-[0.56em] px-[1em] text-sm",
        sm: "py-[0.56em] px-[1em] text-sm",
        lg: "py-[0.875em] px-[1.6em] text-lg",
        xl: "py-[1.1em] px-[2.1em] text-xl",
        icon: "h-5 w-5",
      },
    },
    defaultVariants: {
      variant: "primary",
      size: "default",
    },
  },
);

type IconProps =
  | { startIcon: React.ReactElement; endIcon?: never }
  | { endIcon: React.ReactElement; startIcon?: never }
  | { endIcon?: undefined; startIcon?: undefined };

export type ButtonProps = React.ButtonHTMLAttributes<HTMLButtonElement> &
  VariantProps<typeof buttonVariants> &
  IconProps & {
    isLoading?: boolean;
  };

const Button = forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className, variant, size, startIcon, endIcon, isLoading, children, ...props }, ref) => {
    return (
      <button
        ref={ref}
        className={clsx(buttonVariants({ variant, size }), className)}
        {...props}
      >
        {isLoading && (
          <span>
            <LuLoader size={20} className="animate-spin" />
          </span>
        )}
        {!isLoading && startIcon}
        {children && <span>{children}</span>}
        {!isLoading && endIcon}
      </button>
    );
  },
);

Button.displayName = "Button";

export { Button, buttonVariants };
