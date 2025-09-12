import React, { useState } from "react";
import { IoMdCloseCircle } from "react-icons/io";
import Styles from "./Alert.module.css";

// Defines the Tailwind CSS classes for each alert type.
const typeStyles = {
  info: "border-blue-300 text-blue-800",
  success: "border-green-300 text-green-800",
  warning: "border-yellow-300 text-yellow-800",
  error: "border-red-300 text-red-800",
};

/**
 * A component to display alert messages with different styles based on the type.
 * It combines a custom gradient background from a CSS module with Tailwind CSS for other styles.
 * The alert can be hidden by clicking the close button.
 *
 * @param {object} props - The component props.
 * @param {React.ReactNode} props.children - The content to be displayed inside the alert.
 * @param {'info' | 'success' | 'warning' | 'error'} [props.type='info'] - The type of the alert, which determines the border and text colors.
 * @param {string} [props.className=''] - Additional CSS classes to be applied to the component.
 * @param {() => void} [props.onClose] - An optional callback function that is called when the alert is closed.
 * @returns {JSX.Element} A styled alert box.
 */
export const Alert = ({ children, type = "info", className = "" }) => {
  const [visible, setVisible] = useState(true);

  // Select the appropriate style from the typeStyles object based on the type prop.
  // Defaults to 'info' style if the type is not found.
  const alertTypeStyle = typeStyles[type] || typeStyles.info;

  return (
    <div
      style={{ display: visible ? "block" : "none" }}
      className={`${Styles.alert} border rounded-lg shadow-sm p-4 ${alertTypeStyle} ${className}`}
    >
      <div className="flex items-start justify-between">
        <div>{children}</div>
        <button
          onClick={() => setVisible(false)}
          className="p-1 ml-4 -mt-1 -mr-1 text-xl font-semibold leading-none rounded-full hover:bg-white/30 cursor-pointer"
          aria-label="Close"
        >
          <IoMdCloseCircle size={32} />
        </button>
      </div>
    </div>
  );
};

export default Alert;
