import type { Car } from "./Car";
import type { ErrorData } from "./ErrorData";

export interface CarDetailHookState {
  data: Car | null;
  isLoading: boolean;
  error: ErrorData;
  getCarById: (id: string) => Promise<void>;
}
