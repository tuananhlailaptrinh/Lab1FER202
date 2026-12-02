import { useState } from "react";

function StudentProfile({ profile }) {
  const [isOnline, setIsOnline] = useState(profile.isOnline);

  return (
    <section
      style={{ border: "1px solid", marginBottom: 15, padding: 15 }}
      aria-labelledby="student-name"
    >
      <header
        style={{
          display: "flex",
          alignItems: "center",
          gap: 15,
          marginBottom: 15,
        }}
      >
        <img
          src={profile.avatar}
          alt={profile.fullName}
          style={{
            border: "1px solid",
            borderRadius: "50%",
            height: 80,
            objectFit: "cover",
            width: 80,
          }}
        />
        <div>
          <h1 id="student-name" style={{ margin: 0 }}>
            {profile.fullName}
          </h1>
          <p style={{ margin: "5px 0" }}>Student ID: {profile.studentId}</p>
        </div>
      </header>

      <div style={{ borderTop: "1px solid", paddingTop: 10 }}>
        <p style={{ margin: "8px 0" }}>
          <strong>Class:</strong> {profile.className}
        </p>
        <p style={{ margin: "8px 0" }}>
          <strong>Subject:</strong> {profile.subject}
        </p>
        <div
          style={{
            display: "flex",
            alignItems: "center",
            flexWrap: "wrap",
            gap: 8,
            margin: "10px 0",
          }}
        >
          <strong>Hobbies:</strong>
          <ul
            style={{
              display: "flex",
              flexWrap: "wrap",
              gap: 10,
              listStyle: "none",
              margin: 0,
              padding: 0,
            }}
          >
            {profile.hobbies.map((hobby) => (
              <li key={hobby}>{hobby}</li>
            ))}
          </ul>
        </div>
        <div
          style={{
            display: "flex",
            alignItems: "center",
            flexWrap: "wrap",
            gap: 8,
            margin: "10px 0",
          }}
        >
          <strong>Current Student Status:</strong>{" "}
          <span>{isOnline ? "Online" : "Offline"}</span>
          <button
            type="button"
            onClick={() => setIsOnline(!isOnline)}
            style={{
              border: "2px solid",
              cursor: "pointer",
              marginLeft: 5,
              padding: "5px 10px",
            }}
          >
            {isOnline ? "Switch to Offline" : "Switch to Online"}
          </button>
        </div>
      </div>
    </section>
  );
}

export default StudentProfile;
