
function Badge({ text, color = "bg-gray-100 text-gray-700" }) {
  return (
    <span className={`px-2 py-1 rounded-full text-xs font-medium ${color}`}>
      {text}
    </span>
  );
}

export default Badge;
