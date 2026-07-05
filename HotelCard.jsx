import { Link } from "react-router-dom";
import "./HotelCard.css";

function HotelCard({ hotel }) {
  return (
    <div className="card">
      <img
        src={hotel.thumbnail || hotel.image}
        alt={hotel.name}
        className="card-img"
      />

      <div className="card-body">
        <h3>{hotel.name || hotel.title}</h3>

        <p>📍 {hotel.location}</p>
        <p>⭐ {hotel.rating}</p>
        <p className="price">💰 ₹ {hotel.price}</p>

        <Link to={`/hotel/${hotel.id}`}>
          <button className="btn">View Details</button>
        </Link>
      </div>
    </div>
  );
}

export default HotelCard;