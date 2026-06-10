import { useState, useEffect } from "react";
import {Link} from 'react-router-dom';
import { useDispatch } from 'react-redux';

// prop-types is a library for typechecking of props
import PropTypes from "prop-types";

// @mui material components
import Grid from "@mui/material/Grid";
import AppBar from "@mui/material/AppBar";
import Tabs from "@mui/material/Tabs";
import Tab from "@mui/material/Tab";

// Dashboard components
import ArgonBox from "components/ArgonBox";
import Icon from "@mui/material/Icon";

// Dashboard MUI base styles
import breakpoints from "assets/theme/base/breakpoints";

// Dashboard MUI example components
import DashboardLayout from "examples/LayoutContainers/DashboardLayout";
import DashboardNavbar from "examples/Navbars/DashboardNavbar";
import { resetScheduling } from 'redux/scheduling/scheduling';

const bgImage =
  "https://raw.githubusercontent.com/creativetimofficial/public-assets/master/argon-dashboard-pro/assets/img/profile-layout-header.jpg";

function BaseLayout({ stickyNavbar, stepValue, children }) {
  const [tabsOrientation, setTabsOrientation] = useState("horizontal");
  const [tabValue, setTabValue] = useState(0);

  useEffect(() => {
    // A function that sets the orientation state of the tabs.
    function handleTabsOrientation() {
      return window.innerWidth < breakpoints.values.sm
        ? setTabsOrientation("vertical")
        : setTabsOrientation("horizontal");
    }

    /** 
     The event listener that's calling the handleTabsOrientation function when resizing the window.
    */
    window.addEventListener("resize", handleTabsOrientation);

    // Call the handleTabsOrientation function to set the state with the initial value.
    handleTabsOrientation();

    // Remove event listener on cleanup
    return () => window.removeEventListener("resize", handleTabsOrientation);
  }, [tabsOrientation]);

  const handleSetTabValue = (event, newValue) => {
    stepValue(newValue)
    setTabValue(newValue);
  }

  const dispatch = useDispatch();

  const handleClick = () => {
    dispatch(resetScheduling());
  };

  const configsButton = (
      <ArgonBox
        display="flex"
        justifyContent="center"
        alignItems="center"
        width="3.5rem"
        height="3.5rem"
        bgColor="linear-gradient(310deg,#1171ef,#11cdef)"
        shadow="sm"
        borderRadius="50%"
        position="fixed"
        right="8rem"
        bottom="2rem"
        zIndex={99}
        color="white"
        sx={{ cursor: "pointer" }}
        component={Link}
        to="/scheduled/add/new"
        onClick={handleClick}
      >
        <Icon fontSize="default" color="inherit">
          add
        </Icon>
      </ArgonBox>
  );
 
  return (
    <DashboardLayout
      sx={{
        backgroundImage: ({ functions: { rgba, linearGradient }, palette: { gradients } }) =>
          `${linearGradient(
            rgba(gradients.info.main, 0.6),
            rgba(gradients.info.state, 0.6)
          )}, url(${bgImage})`,
        backgroundPositionY: "50%",
      }}
    >
      <DashboardNavbar />
      <ArgonBox position="relative" spacing={3}>
        <Grid container mb={2}>
          <Grid item xs={0} sm={2} lg={4}>
          </Grid>
          <Grid item xs={12} sm={8} lg={4}>
            <AppBar position="static">
              <Tabs orientation={tabsOrientation} value={tabValue} onChange={handleSetTabValue}>
                <Tab label="Planning" />
                <Tab label="Confirm" />
                <Tab label="Schedule" />
              </Tabs>
            </AppBar>
          </Grid>
          <Grid item xs={0} sm={2} lg={4}>
          </Grid>
        </Grid>
        {children}
        {configsButton}
      </ArgonBox>
    </DashboardLayout>
  );
}

BaseLayout.defaultProps = {
  stickyNavbar: false,
};

BaseLayout.propTypes = {
  stickyNavbar: PropTypes.bool,
  stepValue: PropTypes.func.isRequired,
  children: PropTypes.node.isRequired,
};

export default BaseLayout;
