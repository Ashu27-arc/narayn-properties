"use client";
import { useState } from "react";
import { Search, MapPin, ChevronDown } from "lucide-react";
import { useRouter } from "next/navigation";
export default function SearchPanel() {
  const [mode, setMode] = useState("Buy");
  const [city, setCity] = useState("Any location");
  const [kind, setKind] = useState("Property type");
  const router = useRouter();
  return (
    <div className="search-panel">
      <div className="search-tabs">
        {["Buy", "Rent", "Commercial"].map((x) => (
          <button
            key={x}
            onClick={() => setMode(x)}
            className={mode === x ? "active" : ""}
          >
            {x}
          </button>
        ))}
      </div>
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
        <label>
          <span>PROPERTY TYPE</span>
          <div>
            <ChevronDown size={17} />
            <select value={kind} onChange={(e) => setKind(e.target.value)}>
              <option>Property type</option>
              <option>Apartment</option>
              <option>Villa</option>
              <option>Commercial</option>
            </select>
          </div>
        </label>
        <button
          className="button button-gold search-submit"
          onClick={() =>
            router.push(
              mode === "Rent"
                ? "/rent"
                : mode === "Commercial"
                  ? "/commercial"
                  : "/buy",
            )
          }
        >
          <Search size={17} /> Search properties
        </button>
      </div>
    </div>
  );
}
