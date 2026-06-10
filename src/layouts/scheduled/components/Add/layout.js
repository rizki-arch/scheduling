import PropTypes from "prop-types";

// @mui material components
import Grid from "@mui/material/Grid";

// Dashboard components
import ArgonBox from "components/ArgonBox";

// Dashboard MUI example components
import DashboardLayout from "examples/LayoutContainers/DashboardLayout";
import DashboardNavbar from "examples/Navbars/DashboardNavbar";

const bgImage =
  "https://raw.githubusercontent.com/creativetimofficial/public-assets/master/argon-dashboard-pro/assets/img/profile-layout-header.jpg";

function Layout({ stickyNavbar, children }) {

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
      <DashboardNavbar/>
      <ArgonBox position="relative" mb={3}>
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
