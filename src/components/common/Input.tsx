import clsx from "clsx";
import { type InputHTMLAttributes, forwardRef } from "react";
import { LuInfo } from "react-icons/lu";

export interface InputProps extends Omit<InputHTMLAttributes<HTMLInputElement>, 'onChange' | 'onBlur'> {
  id: string;
  label?: string;
  errorMessage?: string;
  disabled?: boolean;
  icon?: React.ReactNode;
  iconPosition?: "left" | "right";
  showHelperText?: boolean;
  rightText?: string;
  onRightTextClick?: () => void;
  onChange?: (e: React.ChangeEvent<HTMLInputElement>) => void;
  onBlur?: (e: React.ChangeEvent<HTMLInputElement>) => void;
  required?: boolean;
}

const Input = forwardRef<HTMLInputElement, InputProps>(
  ({
    id,
    className,
    errorMessage,
    disabled,
    type,
    label,
    icon,
    iconPosition = "right",
    showHelperText = !!errorMessage || false,
    rightText,
    onRightTextClick,
    onChange,
    onBlur,
    required,
    ...props
  }, ref) => {
    return (
      <div className="relative w-full font-inter">
        <div className="flex justify-between items-center mb-1">
        {label && (
          <label htmlFor={id} className="block text-sm text-dark">
            {label}
            {required && <span className="text-red-500">*</span>}
          </label>
        )}
           {rightText && (
            <p
              className="text-sm text-red-primary text-light flex justify-end cursor-pointer hover:underline"
              onClick={onRightTextClick}
            >
              {rightText}
            </p>
          )}
        </div>
        <div className="relative flex items-center">
          {iconPosition === "left" && icon && (
            <div className="absolute left-3 top-1/2 -translate-y-1/2 transform text-neutral-400">
              {icon}
            </div>
          )}
          <input
            type={type}
            id={id}
            readOnly={disabled}
            className={clsx(
              "w-full rounded-xl border bg-white border-border-light px-3.5 py-2.5 outline-none placeholder:font-light text-dark text-sm placeholder:text-neutral-300 focus:border-dark focus:ring-2 focus:ring-border-light read-only:cursor-not-allowed read-only:opacity-50",
              icon && (iconPosition === "left" ? "pl-10" : "pr-10"),
              className
            )}
            ref={ref}
            onChange={onChange}
            onBlur={onBlur}
            {...props}
          />
          {iconPosition === "right" && icon && (
            <div className="absolute right-3 top-1/2 -translate-y-1/2 transform text-neutral-400">
              {icon}
            </div>
          )}
        </div>
        {showHelperText && errorMessage && (
          <div className={clsx("helper-text error flex items-center gap-1 mt-2")}>
            <LuInfo className="text-red-primary w-4 h-4" />
            <span className="text-xs text-red-primary">{errorMessage}</span>
          </div>
        )}
      </div>
    );
  }
);

Input.displayName = "Input";

export { Input };