// Adding an error type

export interface ErrorData {
  isError: boolean;
  error: string | null;
  //   Change this to error code enums
  errorType?: string | null;
}

export const initialErrorState: ErrorData = {
  isError: false,
  error: null,
};
