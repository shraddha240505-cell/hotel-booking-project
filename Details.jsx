import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";

function Details() {
  const { id } = useParams();
  const [hotel, setHotel] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch("https://demohotelsapi.pythonanywhere.com/hotels/")
      .then((res) => res.json())
      .then((data) => {
        const list = Array.isArray(data) ? data : data?.results || [];

        const foundHotel = list.find((h) => h.id == id);

        setHotel(foundHotel);
        setLoading(false);
      })
      .catch(() => setLoading(false));
  }, [id]);

  if (loading) return <h2>Loading...</h2>;

  if (!hotel) return <h2>Hotel not found ❌</h2>;

  return (
    <div style={{ padding: "20px" }}>
      <h1>{hotel.name || hotel.title}</h1>

      <img
        src={hotel.thumbnail || hotel.image}
        alt="hotel"
        style={{ width: "300px", borderRadius: "10px" }}
      />

      <p>📍 {hotel.location}</p>
      <p>⭐ {hotel.rating}</p>
      <p>💰 ₹ {hotel.price}</p>

      <p>{hotel.description}</p>
    </div>
  );
}

export default Details;