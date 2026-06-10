import { useState, useEffect } from "react";

// prop-types is a library for typechecking of props
import PropTypes from "prop-types";

// @mui material components
import Grid from "@mui/material/Grid";

// Dashboard components
import ArgonBox from "components/ArgonBox";

// Dashboard MUI example components
import DashboardLayout from "examples/LayoutContainers/DashboardLayout";
import DashboardNavbar from "examples/Navbars/DashboardNavbar";

function Layout({ stickyNavbar, children }) {

  return (
    <DashboardLayout>
      <DashboardNavbar absolute={!stickyNavbar} isMini />
      <ArgonBox mt={stickyNavbar ? 3 : 10}>
        <Grid container>
          <Grid item xs={0} sm={2} lg={4}>
          </Grid>
          <Grid item xs={12} sm={8} lg={4}>

          </Grid>
          <Grid item xs={0} sm={2} lg={4}>
          </Grid>
        </Grid>
        {children}
      </ArgonBox>
    </DashboardLayout>
  );
}

// Setting default values for the props of BaseLayout
Layout.defaultProps = {
  stickyNavbar: false,
};

// Typechecking props for BaseLayout
Layout.propTypes = {
  stickyNavbar: PropTypes.bool,
  children: PropTypes.node.isRequired,
};

export default Layout;
