//This component holds the links and title for our quiz and navigation links
import {Link} from "react-router-dom";

export default function Header(){

return (
    <div>
        <h1>Which element are you?</h1>
        <div>
            <p>Based on completely randome things</p>
          <div className="header">
            <Link to="/">Home</Link>
            <Link to="/quiz">Quiz</Link>         
          </div>  
        </div>
    </div>
);
}