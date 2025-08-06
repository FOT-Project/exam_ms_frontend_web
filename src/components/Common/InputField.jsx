export default function InputField({
  label,
  type = "text",
  className = "",
  ...props
}) {
  return (
    <div className="mb-4">
      {label && (
        <label className="block mb-1 text-gray-700 font-medium">{label}</label>
      )}
      <input
        type={type}
        {...props}
        className={`w-full px-3 py-2 border border-gray-300 rounded focus:outline-none focus:border-blue-500 ${className}`}
      />
    </div>
  );
}
