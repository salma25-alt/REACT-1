function Profile({nam,age,im}) {
  return (
    <div className="card profile">

      <h2>Profile Section </h2>

      <img
        src={im}
        alt="my image"
      />

      <p>
        Name: <b>{nam}</b>
      </p>

      <p>Age: {age}</p>

    </div>
  );
}

export default Profile;