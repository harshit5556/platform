import Button from "../Button/Button";
import "./Card.css";

const Card = ({ title, description, rating, students, image }) => {
  return (
    <div className="card">
      <img src={image} alt="course" className="card-img" />
      <div className="card-content">
        <h3>{title}</h3>
        <p>{description}</p>

        <div className="card-meta">
          <span>⭐ {rating}</span>
          <span>{students} students</span>
        </div>

        <Button fullWidth>Enroll Now</Button>
      </div>
    </div>
  );
};

export default Card;