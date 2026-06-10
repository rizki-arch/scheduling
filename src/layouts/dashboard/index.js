import React, { useEffect } from "react";
import { useSelector, useDispatch } from 'react-redux';
// @mui material components
import Grid from "@mui/material/Grid";

// Dashboard MUI components
import ArgonBox from "components/ArgonBox";

// Dashboard MUI example components
import DashboardLayout from "examples/LayoutContainers/DashboardLayout";
import DashboardNavbar from "examples/Navbars/DashboardNavbar";
import Footer from "examples/Footer";
import DetailedStatisticsCard from "examples/Cards/StatisticsCards/DetailedStatisticsCard"; 

// Dashboard base styles
import typography from "assets/theme/base/typography";

// Data
import { asyncPopulateSchedules } from '../../redux/schedule/action'

function Default() {
  const { size } = typography;
  const {
    schedule = [],
  } = useSelector((states) => states);

  const dispatch = useDispatch();

  useEffect(() => {
    dispatch(asyncPopulateSchedules()); 
  }, [dispatch]);


  function scheduleFilter (filter) {
    const total = schedule.filter(row => row.status === filter)
    return total.length
  }

  return (
    <DashboardLayout>
      <DashboardNavbar />
      <ArgonBox py={3}>
        <Grid container spacing={3} mb={3}>
          <Grid item xs={12} md={6} lg={4}>
            <DetailedStatisticsCard
              title="CREATED PLAN"
              count={scheduleFilter('PLAN')}
              icon={{ color: "warning", component: <i className="ni ni-watch-time" /> }}
              percentage={{ color: "success", count: "Schedule created" }}
            />
          </Grid>
          <Grid item xs={12} md={6} lg={4}>
            <DetailedStatisticsCard
              title="PLAN CONFIRMED"
              count={scheduleFilter('CONFIRMED')}
              icon={{ color: "success", component: <i className="ni ni-calendar-grid-58" /> }}
              percentage={{ color: "success", count: "Schedule created" }}
            />
          </Grid>
          <Grid item xs={12} md={6} lg={4}>
            <DetailedStatisticsCard
              title="PLAN SCHEDULED"
              count={scheduleFilter('SCHEDULED')}
              icon={{ color: "info", component: <i className="ni ni-collection" /> }}
              percentage={{ color: "success", count: "Schedule created" }}
            />
          </Grid>
        </Grid>
        <Grid container spacing={3} mb={3}>
          <Grid item xs={12} lg={12}>

          </Grid>
        </Grid>
      </ArgonBox>
      <Footer />
    </DashboardLayout>
  );
}

export default Default;
