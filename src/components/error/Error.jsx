import { Link } from "react-router";
import { error } from "./Error.module.css";

const ErrorPage = () => {
  return (
    <div className={error}>
      <h1>Oh no, this route doesn't exist!</h1>
      <Link to="/">
        Go back to Home
      </Link>
    </div>
  );
};

export default ErrorPage;
