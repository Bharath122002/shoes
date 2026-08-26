import {
  Link
} from "react-router-dom";


function CategoryCard({
  title,
  description,
  image,
  link
}) {

  return (

    <Link
      to={link}
      className="category-card"
    >

      <img
        src={image}
        alt={title}
      />


      <div className="category-overlay">

        <div>

          <h3>
            {title}
          </h3>

          <p>
            {description}
          </p>

          <span>
            Explore →
          </span>

        </div>

      </div>

    </Link>

  );

}


export default CategoryCard;