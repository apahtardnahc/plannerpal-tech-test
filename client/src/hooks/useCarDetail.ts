import { useState } from "react";
import type { CarDetailHookState } from "../types/CarDetailHookState";
import type { Car } from "../types/Car";
import type { ErrorData } from "../types/ErrorData";
import { initialErrorState } from "../types/ErrorData";
import { fetchCarById } from "../services/api";

// Id checks
// return a function to for it to call
export function useCarDetail(): CarDetailHookState {
  // If we want to expand or create a useAllCars hook we cna create Car[] in the use state below
  const [data, setData] = useState<Car | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<ErrorData>(initialErrorState);

  async function getCarById(id: string) {
    // Would use this as a way to cancel async requests
    // const controller = new AbortController()
    try {
      setLoading(true);
      setError(initialErrorState);

      // Could do some checks on the id make sure it's not empty etc
      // const data = await fetchCarById(id, controller.signal);
      const data = await fetchCarById(id);
      setData(data);
    } catch (err) {
      const errorMessage =
        err instanceof Error ? err.message : "An error has occured";

      let errorType = null;
      //extract to a util file
      //   "Network error: Failed to fetch"
      if (errorMessage.includes("Network error")) {
        // create this as a set of enum types
        errorType = "network";
      } else if (errorMessage.includes("Car not found")) {
        errorType = "notfound";
      }
      // Added errorType section for conditional render of error messages
      setError((prev) => ({
        ...prev,
        isError: true,
        error: errorMessage,
        errorType: errorType ?? null,
      }));
    } finally {
      setLoading(false);
    }
  }

  return {
    data,
    isLoading: loading,
    error,
    getCarById,
  };
}
