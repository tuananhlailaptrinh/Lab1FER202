function FriendItem({ friend, onToggleFollow }) {
  return (
    <li
      style={{
        display: "flex",
        alignItems: "center",
        flexWrap: "wrap",
        gap: 10,
        borderTop: "1px solid",
        padding: "10px 0",
      }}
    >
      <span style={{ flex: 1, fontWeight: "bold" }}>{friend.name}</span>
      <span>{friend.age}</span>
      <span style={{ flex: 1 }}>{friend.address}</span>
      <button
        type="button"
        onClick={() => onToggleFollow(friend.id)}
        style={{ border: "1px solid", cursor: "pointer", minWidth: 80, padding: "5px 10px" }}
      >
        {friend.isFollowing ? "Unfollow" : "Follow"}
      </button>
    </li>
  );
}

export default FriendItem;
