export default function Avatar({ user, size = 36 }) {
  const style = { width: size, height: size };
  if (user?.image) {
    return (
      <img
        src={user.image}
        alt={user.name}
        referrerPolicy="no-referrer"
        style={style}
        className="rounded-full object-cover"
      />
    );
  }
  return (
    <span
      style={style}
      className="grid place-items-center rounded-full bg-primary text-sm font-semibold text-primary-content"
    >
      {user?.name?.[0]?.toUpperCase() || "U"}
    </span>
  );
}