"use client";
import { useState } from "react";
import { Search, MapPin } from "lucide-react";
import { useRouter } from "next/navigation";
export default function SearchPanel() {
  const [city, setCity] = useState("Any location");
  const router = useRouter();
  return (
    <div className="search-panel">
      <div className="search-fields">
        <label>
          <span>LOCATION</span>
          <div>
            <MapPin size={17} />
            <select value={city} onChange={(e) => setCity(e.target.value)}>
              <option>Any location</option>
              <option>Noida</option>
              <option>Gurugram</option>
              <option>Delhi</option>
              <option>Ghaziabad</option>
            </select>
          </div>
        </label>
        <button
          className="button button-gold search-submit"
          style={{ backgroundColor: "#fd7501", borderColor: "#fd7501" }}
          onClick={() =>
            router.push(
              city === "Any location"
                ? "/buy"
                : `/buy?city=${encodeURIComponent(city)}`,
            )
          }
        >
          <Search size={17} /> Search properties
        </button>
      </div>
    </div>
  );
}
