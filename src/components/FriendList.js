import { useState } from "react";
import FriendItem from "./FriendItem";

function FriendList({ friends }) {
  const [friendList, setFriendList] = useState(friends);

  function toggleFollowing(friendId) {
    setFriendList((oldFriends) => {
      const newFriends = oldFriends.map((friend) => {
        if (friend.id === friendId) {
          return { ...friend, isFollowing: !friend.isFollowing };
        }

        return friend;
      });

      return newFriends;
    });
  }

  return (
    <section
      style={{ border: "1px solid", marginBottom: 15, padding: 15 }}
      aria-labelledby="friends-heading"
    >
      <h2 id="friends-heading" style={{ margin: 0 }}>
        My Friends
      </h2>
      <p style={{ margin: "8px 0" }}>Total Friends: {friendList.length}</p>
      <ul style={{ listStyle: "none", margin: "12px 0", padding: 0 }}>
        {friendList.map((friend) => (
          <FriendItem
            key={friend.id}
            friend={friend}
            onToggleFollow={toggleFollowing}
          />
        ))}
      </ul>
    </section>
  );
}

export default FriendList;
