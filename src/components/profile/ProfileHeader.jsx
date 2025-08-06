import Avatar from "../Common/Avatar";

export default function ProfileHeader({ user }) {
  return (
    <div className="profile-header">
      <Avatar src={user.avatar} alt={user.name} size={80} />
      <div>
        <h2>{user.name}</h2>
        <span>{user.role}</span>
      </div>
    </div>
  );
}
