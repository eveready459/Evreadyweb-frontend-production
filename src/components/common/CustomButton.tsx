import { ReactNode, ButtonHTMLAttributes } from "react";

interface CustomButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  children: ReactNode;
}

const CustomButton = ({ children, className, ...props }: CustomButtonProps) => {
  return (
    <button
      className={`bg-[#EE1C25] text-white px-5 max-xl:py-4 max-2xl:px-3 py-5 cursor-pointer text-[16px] max-xl:text-[14px] font-normal uppercase hover:bg-white hover:text-[#EE1C25] transition duration-300 ${className || ""}`}
      {...props}
    >
      {children}
    </button>
  );
};

export default CustomButton;
