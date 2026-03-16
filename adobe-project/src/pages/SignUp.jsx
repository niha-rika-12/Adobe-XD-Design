import { useNavigate } from "react-router-dom";
import MobileContainer from "../components/MobileContainer";

function Signup(){

  const navigate = useNavigate();

  const handleSubmit = (e) =>{
    e.preventDefault();
    navigate("/profile");
  }

  return(

    <MobileContainer>

      <h2>Create your PopX account</h2>

      <form onSubmit={handleSubmit}>

        <input placeholder="Full Name" required />

        <input placeholder="Phone number" required />

        <input type="email" placeholder="Email address" required />

        <input type="password" placeholder="Password" required />

        <input placeholder="Company name" />

        <p>Are you an Agency?</p>

        <label>
          <input type="radio" name="agency" /> Yes
        </label>

        <label>
          <input type="radio" name="agency" /> No
        </label>

        <button className="primary">
          Create Account
        </button>

      </form>

    </MobileContainer>

  )
}

export default Signup