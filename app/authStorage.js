export const readStoredAuth = () => {
  const token = localStorage.getItem("admin_token") || "";
  let admin = {};
  try {
    admin = JSON.parse(localStorage.getItem("admin")) || {};
  } catch {
    // Ignore a damaged value.
  }
  return { token, admin };
};

export const writeStoredAuth = ({ token, admin }) => {
  localStorage.setItem("admin_token", token);
  localStorage.setItem("admin", JSON.stringify(admin));
};

export const clearStoredAuth = () => {
  localStorage.removeItem("admin_token");
  localStorage.removeItem("admin");
};
