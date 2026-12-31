// Page access by username. This only controls the UI: the backend must enforce permissions.
const FULL_ACCESS_USERNAMES = ["techheadsv28", "ocsv28", "pictofest", "besv28"];
const RESTRICTED_ACCESS_USERNAMES = ["after_event_coords"];

// Pages that every logged-in account can open.
const OPEN_PAGES = ["/dashboard", "/dashboard/earlybird"];
// Pages that only full-access accounts can open.
const FULL_ACCESS_PAGES = [
  "/dashboard/leaderboard",
  "/dashboard/votes",
  "/dashboard/homepage",
];

export const canAccess = (username, pathname) => {
  if (OPEN_PAGES.includes(pathname)) return true;
  if (FULL_ACCESS_USERNAMES.includes(username)) return true;
  return (
    RESTRICTED_ACCESS_USERNAMES.includes(username) &&
    !FULL_ACCESS_PAGES.includes(pathname)
  );
};
