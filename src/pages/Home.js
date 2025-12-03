import { Link } from "react-router-dom";

function Home() { 
  return (
  <>
    <h1>Home Page</h1>
    Go to <Link to="/products">the list of products</Link>
  </>
);
}

export default Home;