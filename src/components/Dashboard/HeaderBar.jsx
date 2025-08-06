import Avatar from "../Common/Avatar";

export default function HeaderBar({ title, user }) {
  return (
    <header className="flex items-center justify-between bg-gray-100 px-6 py-3 shadow">
      <h2 className="text-xl font-bold text-gray-800">{title}</h2>
      <div className="flex items-center space-x-3">
        <span className="font-semibold text-gray-700">{user.name}</span>
        <span className="text-gray-500 text-sm">({user.role})</span>
        <Avatar src={user.avatar} alt={user.name} />
      </div>
    </header>
  );
}
