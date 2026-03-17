import { useState } from "react";
import "./App.css";
import { useCarDetail } from "./hooks/useCarDetail";
import { CarSearchResults } from "./components/CarSearchResults";

function App() {
  // example id - note abc-def-[001 -> 020] eg - "abc-def-001", "abc-def-002" etc
  const [carId, setCarId] = useState("");

  const { data, isLoading, error, getCarById } = useCarDetail();

  const handleSearch = async () => {
    // TODO: Call fetchCarById with the carId and update the state accordingly.
    // We're passing in the car ID to the hook and then
    // Check for empty string
    // If string is null or empty add validation to the search bar a simple validation message
    if (!carId.trim() || carId.trim() === "") return;

    // regex to validate it's of type ###-###-###
    // regex to validate it's of type abc-def-[001 -> 020]

    // Other cases to conside r
    /*
      "aaa", "aaa-", "aaa-a", "aaa-aa-" etc
    */

    await getCarById(carId);
  };

  return (
    <div className="app">
      <h1>Car Finder</h1>
      {/* Move this into it's own component: Search bar */}
      <div className="search">
        <input
          type="text"
          placeholder="Enter a car ID (e.g. abc-def-001)"
          value={carId}
          onChange={(e) => setCarId(e.target.value)}
        />
        {/* Button change on load */}
        {/* Prevents addittional requests going off after first request sent */}
        {/* Could disable the button if there the search bar is empty too || !carId.trim() */}
        <button onClick={handleSearch} disabled={isLoading}>
          {isLoading ? "..." : "Search"}
        </button>
      </div>
      {/* TODO: Handle the different states below — loading, error, and displaying the car */}
      {/* Loading is done at this section */}
      {/* Car report or results maybe and have that with the states */}
      {/* <CarCard carData={hardCodedData} /> */}
      {/* Moving this logic down a layer */}
      {/* {data && <CarCard carData={data} />} */}
      {/* {error && <p>Error: {error}</p>} */}
      {/* <CarCard carData={hardCodedData} /> */}
      <div className="container">
        <CarSearchResults data={data} isLoading={isLoading} error={error} />
      </div>
    </div>
  );
}

export default App;
