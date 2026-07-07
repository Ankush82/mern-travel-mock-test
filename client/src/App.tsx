import { useEffect, useState } from "react";
import { Navbar } from "./components/Navbar";
import { SearchBar } from "./components/SearchBar";
import { DestinationList } from "./components/DestinationList";
import { TripCartSidebar } from "./components/TripCartSidebar";
import { NameGateModal } from "./components/NameGateModal";
import { TripProvider, useTrip } from "./context/TripContext";
import { fetchDestinations } from "./api/client";
import type { Destination } from "./types/travel";
import "./App.css";

const CATEGORIES = ["all", "beach", "mountain", "city", "heritage"];

function Planner() {
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("all");
  const [destinations, setDestinations] = useState<Destination[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const { addItem } = useTrip();

  useEffect(() => {
    setLoading(true);
    setError(null);
    fetchDestinations({ search, category })
      .then((results) => {
        setDestinations(results);
        setLoading(false);
      })
      .catch((err: Error) => {
        setError(err.message);
        setLoading(false);
      });
  }, [search, category]);

  return (
    <div className="planner">
      <div className="planner-main">
        <SearchBar value={search} onChange={setSearch} />
        <div className="category-tabs">
          {CATEGORIES.map((c) => (
            <button
              key={c}
              className={c === category ? "active" : ""}
              onClick={() => setCategory(c)}
            >
              {c}
            </button>
          ))}
        </div>
        <DestinationList
          destinations={destinations}
          loading={loading}
          error={error}
          onAdd={(destination) =>
            addItem({
              destinationId: destination.id,
              name: destination.name,
              pricePerNight: destination.pricePerNight,
              nights: 3,
              travelers: 1,
            })
          }
        />
      </div>
      <TripCartSidebar />
    </div>
  );
}

function App() {
  return (
    <TripProvider>
      <div className="app">
        <Navbar />
        <Planner />
        <NameGateModal />
      </div>
    </TripProvider>
  );
}

export default App;
