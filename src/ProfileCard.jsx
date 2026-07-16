function ProfileCard({
  name,
  bio,
  status,
  likes,
  onLike,
  skills,
  showMore,
  setShowMore,
}) {
  return (
    <div>
      <h1>{name}</h1>

      <p>{bio}</p>

      <p>
        <strong>Status:</strong> {status}
      </p>

      <button onClick={onLike}>
         Like
      </button>

      <p>{likes} likes</p>

      <h3>Skills</h3>

      <ul>
        {skills.map((skill) => (
          <li key={skill.id}>{skill.name}</li>
        ))}
      </ul>

      {showMore && (
        <p>
          I am learning React and building modern web applications.
        </p>
      )}

      <button onClick={() => setShowMore(!showMore)}>
        {showMore ? "Show Less" : "Show More"}
      </button>
    </div>
  );
}

export default ProfileCard;