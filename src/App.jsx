import { useState, useEffect } from "react";
import ProfileCard from "./ProfileCard";

function App() {
  const [likes, setLikes] = useState(0);
  const [showMore, setShowMore] = useState(false);
  const [status, setStatus] = useState("");

  const skills = [
    { id: 1, name: "HTML" },
    { id: 2, name: "CSS" },
    { id: 3, name: "JavaScript" },
    { id: 4, name: "React" },
  ];

  useEffect(() => {
    document.title = `Navya - ${likes} likes`;
  }, [likes]);

  return (
    <div style={{ padding: "20px" }}>
      <input
        type="text"
        placeholder="Enter your status"
        value={status}
        onChange={(e) => setStatus(e.target.value)}
      />

      <ProfileCard
        name="Navya Kuchhal"
        bio="Student learning React."
        status={status}
        likes={likes}
        onLike={() => setLikes(likes + 1)}
        skills={skills}
        showMore={showMore}
        setShowMore={setShowMore}
      />
    </div>
  );
}

export default App;