export default function Avatar({ src, alt = "Avatar", size = 40 }) {
  return (
    <img
      src={src || "/default-avatar.png"}
      alt={alt}
      width={size}
      height={size}
      className="rounded-full border border-gray-300"
    />
  );
}
