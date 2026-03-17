import type { Car } from "../types/Car";
import type { ErrorData } from "../types/ErrorData";
import { CarCard } from "./CarCard";

interface CarSearchResults {
  data: Car | null | undefined;
  isLoading: boolean;
  error: ErrorData;
}

export function CarSearchResults({ data, isLoading, error }: CarSearchResults) {
  // Take down the states and render based on the states

  if (isLoading) return <div> Loading...</div>;
  if (error.isError) {
    if (error.errorType === "notfound")
      return <div>Apologies, the car you're looking for was not found</div>;
    if (error.errorType === "network")
      return <div>There was a network error</div>;
  }

  // If there is data and we want to create an array of these cards we could map thorugh
  // data.map ... return CarCard key={c.id} etc
  if (data) return <CarCard carData={data} />;

  // fallthrough // just in case it reaches this far
  return null;
}
