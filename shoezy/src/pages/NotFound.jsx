import {
  Link
} from "react-router-dom";


function NotFound() {

  return (

    <main className="not-found">

      <div className="not-found-number">
        404
      </div>

      <h1>
        Page Not Found
      </h1>

      <p>
        Sorry, the page you're looking
        for doesn't exist.
      </p>

      <Link
        to="/"
        className="home-button"
      >
        ← Back to Home
      </Link>

    </main>

  );

}


export default NotFound;