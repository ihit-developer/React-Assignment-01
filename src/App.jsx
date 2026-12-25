import "./App.css";
function App() {
  return (
    <>
      <div className="profile-container">
        <h1>M. Ihtisham</h1>

        <p className="introduction">
          Hello! My name is Ihtisham. I am a student interested in web
          development. I enjoy learning new technologies and creating websites.
        </p>

        <h2>My Skills</h2>

        <ul className="skills-list">
          <li>HTML</li>
          <li>CSS</li>
          <li>JavaScript</li>
          <li>React</li>
        </ul>

        <img src="/profile.jpg" alt="My Profile" className="profile-image" />

        <footer className="footer">
          Thank you for visiting my introduction page!
        </footer>
      </div>
    </>
  );
}

export default App;
