import { useState } from "react";
import { trackPackage } from "../services/api";
import SearchBar from "../components/SearchBar";
import PackageDetails from "../components/PackageDetails";

export default function Track() {
  const [result, setResult] = useState("");

  const handleSearch = async (id) => {
    const data = await trackPackage(id);
    setResult(data);
  };

  return (
    <div>
      <h1>Track Shipment</h1>

      <SearchBar onSearch={handleSearch} />

      <PackageDetails data={result} />
    </div>
  );
}