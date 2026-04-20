import { useState } from "react";

export default function SearchBar({ onSearch }) {
  const [id, setId] = useState("");

  return (
    <div>
      <input
        value={id}
        onChange={(e) => setId(e.target.value)}
        placeholder="Enter Package ID"
      />
      <button onClick={() => onSearch(id)}>Track</button>
    </div>
  );
}