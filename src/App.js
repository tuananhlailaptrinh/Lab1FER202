import FriendList from "./components/FriendList";
import StudentProfile from "./components/StudentProfile";
import friends from "./datas/friends";
import studentProfile from "./datas/student";

function App() {
  return (
    <main style={{ maxWidth: 700, margin: "20px auto", padding: 10 }}>
      <StudentProfile profile={studentProfile} />
      <FriendList friends={friends} />
    </main>
  );
}

export default App;
