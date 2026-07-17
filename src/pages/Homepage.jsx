
import"./Homepage.css"
import catImage from "../assets/f82d32d49cba35f5aa730534e686e144.jpg";
function Homepage() {
  return (
    <div>
      <h1>Welcome to My Website</h1>
        <img src={catImage} alt="Cat" />
      <p>This is the home page.</p>
    </div>
  );
}

export default Homepage;