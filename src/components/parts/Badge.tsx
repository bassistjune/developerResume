
const Badge = ({ children, variant = "default" }: { children: React.ReactNode, variant?: "default" | "outline" | "secondary" }) => {
    const baseClasses = "inline-flex items-center px-2 py-1 rounded-md text-xs";
    const variants = {
        default: "bg-blue-100 text-blue-800",
        outline: "border border-gray-300 text-gray-700",
        secondary: "bg-gray-100 text-gray-800 hover:bg-gray-200"
    };

    return (
        <span className={`${baseClasses} ${variants[variant]}`}>
        {children}
      </span>
    );
};

export default Badge;