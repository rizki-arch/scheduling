import { useState, useEffect, useMemo } from "react";

// react-router components
import { Routes, Route, Navigate, useLocation } from "react-router-dom";

// @mui material components
import { ThemeProvider } from "@mui/material/styles";
import CssBaseline from "@mui/material/CssBaseline";

// Dashboard MUI example components
import Sidenav from "examples/Sidenav";

// Dashboard MUI themes
import theme from "assets/theme";
import themeDark from "assets/theme-dark";
import themeDarkRTL from "assets/theme-dark/theme-rtl";

// RTL plugins
import rtlPlugin from "stylis-plugin-rtl";
import createCache from "@emotion/cache";

// Dashboard MUI routes
import routes from "routes";

// Dashboard MUI contexts
import { useArgonController, setMiniSidenav, setOpenConfigurator } from "context";

// Images
import brand from "assets/images/logo.png";
import brandDark from "assets/images/logo.png";

// Icon Fonts
import "assets/css/nucleo-icons.css";
import "assets/css/nucleo-svg.css";

import Add from "layouts/scheduled/components/Add";
import Profile from "layouts/profile";
import AddUser from "layouts/users/components";
import Settle from "layouts/users/components/settle";
import AddSettle from "layouts/approvals/components";
import Additional from "layouts/activity/components/additional.js";
import Preview from "layouts/activity/components/preview.js";
import Activity from "layouts/activity/components/activity.js";
import Files from "layouts/activity/components/files.js";
import Detail from "layouts/activity/components/detail.js";

export default function App() {
  const [controller, dispatch] = useArgonController();
  const { miniSidenav, direction, layout, openConfigurator, sidenavColor, darkSidenav, darkMode } =
    controller;
  const [onMouseEnter, setOnMouseEnter] = useState(false);
  const [rtlCache, setRtlCache] = useState(null);
  const { pathname } = useLocation();

  // Cache for the rtl
  useMemo(() => {
    const cacheRtl = createCache({
      key: "rtl",
      stylisPlugins: [rtlPlugin],
    });

    setRtlCache(cacheRtl);
  }, []);

  // Open sidenav when mouse enter on mini sidenav
  const handleOnMouseEnter = () => {
    if (miniSidenav && !onMouseEnter) {
      setMiniSidenav(dispatch, false);
      setOnMouseEnter(true);
    }
  };

  // Close sidenav when mouse leave mini sidenav
  const handleOnMouseLeave = () => {
    if (onMouseEnter) {
      setMiniSidenav(dispatch, true);
      setOnMouseEnter(false);
    }
  };

  // Setting the dir attribute for the body element
  useEffect(() => {
    document.body.setAttribute("dir", direction);
  }, [direction]);

  // Setting page scroll to 0 when changing the route
  useEffect(() => {
    document.documentElement.scrollTop = 0;
    document.scrollingElement.scrollTop = 0;
  }, [pathname]);

  const getRoutes = (allRoutes) =>
    allRoutes.map((route) => {
      if (route.collapse) {
        return getRoutes(route.collapse);
      }

      if (route.route) {
        return <Route exact path={route.route} element={route.component} key={route.key} />;
      }

      return null;
    });

  return (
    <ThemeProvider theme={darkMode ? themeDark : theme}>
      <CssBaseline />
      {layout === "dashboard" && (
        <>
          <Sidenav
            color={sidenavColor}
            brand={darkSidenav || darkMode ? brand : brandDark}
            brandName="SCHEDULING"
            routes={routes}
            onMouseEnter={handleOnMouseEnter}
            onMouseLeave={handleOnMouseLeave}
          />
        </>
      )}
      {layout === "vr" && <Configurator />}
      <Routes>
        {getRoutes(routes)}
        <Route path="*" element={<Navigate to="/dashboard" />} />
        <Route exact path="/scheduled/add/:scheduleId" element={<Add />} key="add"/>
        <Route exact path="/user/:userId" element={<Profile />} key="detail"/>
        <Route exact path="/user/add/:id" element={<AddUser />} key="add"/>
        <Route exact path="/user/settle" element={<Settle />} key="add"/>
        <Route exact path="/setting/:params/:id" element={<AddSettle />} key="add"/>
        <Route exact path="/assignment/additional/:scheduleId" element={<Additional />} key="add"/>
        <Route exact path="/assignment/preview/:scheduleId/:email" element={<Preview />} key="add"/>
        <Route exact path="/assignment/activity/:scheduleId" element={<Activity />} key="add"/>
        <Route exact path="/assignment/files/:scheduleId" element={<Files />} key="add"/>
        <Route exact path="/assignment/detail/:scheduleId" element={<Detail />} key="add"/>
      </Routes>
    </ThemeProvider>
  );
}
