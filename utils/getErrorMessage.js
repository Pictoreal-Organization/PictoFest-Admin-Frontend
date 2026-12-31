export const getErrorMessage = (err, fallback = "Request failed") =>
  err?.response?.data?.message || fallback;
