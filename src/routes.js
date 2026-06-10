// Dashboard MUI layouts
import Dashboard from "layouts/dashboard";
import Activity from "layouts/activity";
import Scheduled from "layouts/scheduled";
import Users from "layouts/users";
import Settings from "layouts/approvals";

// Argon Dashboard 2 MUI components
import ArgonBox from "components/ArgonBox";

const routes = [
  {
    type: "route",
    name: "Dashboard",
    key: "dashboard",
    route: "/dashboard",
    icon: <ArgonBox component="i" color="dark" fontSize="14px" className="ni ni-tv-2" />,
    component: <Dashboard />,
  },
  {
    type: "route",
    name: "Activity",
    key: "activity",
    route: "/activity",
    icon: (
      <ArgonBox component="i" color="dark" fontSize="14px" className="ni ni-watch-time" />
    ),
    component: <Activity />,
  },
  {
    type: "route",
    name: "Scheduled",
    key: "scheduled",
    route: "/scheduled",
    icon: <ArgonBox component="i" color="dark" fontSize="14px" className="ni ni-calendar-grid-58" />,
    component: <Scheduled />,
  },
  { type: "title", title: "Utility", key: "account-pages" },
  {
    type: "route",
    name: "Users",
    key: "users",
    route: "/users",
    icon: <ArgonBox component="i" color="dark" fontSize="14px" className="ni ni-single-02" />,
    component: <Users />,
  },
  {
    type: "route",
    name: "Settings",
    key: "settings",
    route: "/settings",
    icon: <ArgonBox component="i" color="dark" fontSize="14px" className="ni ni-settings-gear-65" />,
    component: <Settings />,
  },
];

export default routes;
