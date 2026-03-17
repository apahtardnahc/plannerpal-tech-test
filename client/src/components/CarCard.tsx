import "./CarCard.css";
import type { Car } from "../types/Car";

interface CarDetailProps {
  carData: Car;
}

export function CarCard({ carData }: CarDetailProps) {
  return (
    // Semantic html
    // Grid layout with cost at the bottom make model on one side
    // Row1 : Make model Color
    // Row2: Age Fuel type Damage
    // Row3: Cost of vehicle
    <article className="car-card">
      <h2 className="title">Car details:</h2>
      <dl className="details">
        <div className="data">
          <dt>Make</dt>
          <dd>{carData.make}</dd>
        </div>
        <div className="data">
          <dt>Model</dt>
          <dd>{carData.model}</dd>
        </div>
        <div className="data">
          <dt>Age</dt>
          <dd>{carData.age}</dd>
        </div>
        <div className="data">
          <dt>Colour</dt>
          <dd>{carData.colour}</dd>
        </div>
        {/* Enums/Set typing for fuel types */}
        <div className="data">
          <dt>Fuel type</dt>
          <dd>{carData.fuelType}</dd>
        </div>
        <div className="data">
          <dt>Damage</dt>
          <dd>{carData.damage ?? "No damage"}</dd>
        </div>
        {/* 
        Currency formatting done in CSS but better to have a 
        currency parse/format function that returns the correctly formatted cost
        e.g. 10000 should be 10,000 at least in GBP formatting, different in EU 
        */}
        <div className="data">
          <dt>Cost</dt>
          <dd className="currency">{carData.cost}</dd>
        </div>
      </dl>
    </article>
  );
}
