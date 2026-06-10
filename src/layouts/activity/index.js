import React, { useEffect } from "react";

// @mui material components
import Grid from "@mui/material/Grid";

// Dashboard MUI components
import ArgonBox from "components/ArgonBox";


// Dashboard MUI
import DashboardLayout from "examples/LayoutContainers/DashboardLayout";
import DashboardNavbar from "examples/Navbars/DashboardNavbar";
import ScheduleActivity from "layouts/activity/components";
 
const bgImage =
  "https://raw.githubusercontent.com/creativetimofficial/public-assets/master/argon-dashboard-pro/assets/img/profile-layout-header.jpg";

function Activity() {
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
          <ArgonBox position="relative" mb={3}>
            <Grid container spacing={3}>
              <Grid item xs={12} md={2}>

              </Grid>
              <Grid item xs={12} md={8}>
                <ScheduleActivity />
              </Grid>
              <Grid item xs={12} md={2}>

              </Grid>
            </Grid>
          </ArgonBox>
      </DashboardLayout>
  );
}

export default Activity;
