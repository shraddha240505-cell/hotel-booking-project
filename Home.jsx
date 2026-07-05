import { useEffect, useState } from "react";
import HotelCard from "../components/HotelCard";

function Home() {
  const [search, setSearch] = useState("");
  const [hotels, setHotels] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch("https://demohotelsapi.pythonanywhere.com/hotels/")
      .then((res) => res.json())
      .then((data) => {
        console.log("API DATA:", data);

        const finalData = Array.isArray(data)
          ? data
          : data?.results || data?.data || [];

        setHotels(finalData);
        setLoading(false);
      })
      .catch((err) => {
        console.log(err);
        setLoading(false);
      });
  }, []);

  const filteredHotels = hotels.filter((hotel) =>
    (hotel.name || hotel.title || "")
      .toLowerCase()
      .includes(search.toLowerCase())
  );

  if (loading) return <h2>Loading hotels...</h2>;

  return (
    <div style={{ padding: "20px" }}>
      <h1>🏨 Hotel Booking</h1>

      {/* Search */}
      <input
        type="text"
        placeholder="Search hotel..."
        value={search}
        onChange={(e) => setSearch(e.target.value)}
        style={{
          width: "300px",
          padding: "10px",
          margin: "20px 0",
        }}
      />

      {/* Hotels Grid */}
      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fit, minmax(250px, 1fr))",
          gap: "20px",
        }}
      >
        {filteredHotels.map((hotel) => (
          <HotelCard key={hotel.id} hotel={hotel} />
        ))}
      </div>
    </div>
  );
}

export default Home;