import React, { useEffect, useState } from "react";
import { useSelector, useDispatch } from 'react-redux';
import { useParams } from "react-router-dom";
// @mui material components
import Card from "@mui/material/Card";
import Grid from "@mui/material/Grid";

// Dashboard MUI components
import ArgonBox from "components/ArgonBox";
import ArgonTypography from "components/ArgonTypography";

// Dashboard MUI examples
import DashboardLayout from "examples/LayoutContainers/DashboardLayout";
import DashboardNavbar from "examples/Navbars/DashboardNavbar";
import Table from "examples/Tables/Table";
import authorsTableData from "layouts/activity/data/authorsTableData";
// Utils
import { convertTZ } from 'utils/datetime';

import { asyncActivityByEmail } from 'redux/activity/action'

const bgImage =
  "https://raw.githubusercontent.com/creativetimofficial/public-assets/master/argon-dashboard-pro/assets/img/profile-layout-header.jpg";

function Activity() {
  const { scheduleId } = useParams();
  const { columns } = authorsTableData;
  const {
    activity = [],
  } = useSelector((states) => states);

    const dispatch = useDispatch();

    useEffect(() => {
      const controller = new AbortController();
      dispatch(asyncActivityByEmail({id_schedule:scheduleId}));
      return () => {
        controller.abort();
      };
    }, [dispatch, scheduleId]);
    
    function Function({ job }) {
        return (
          <ArgonBox display="flex" flexDirection="column">
            <ArgonTypography variant="caption" fontWeight="medium" color="text">
              {job}
            </ArgonTypography>
          </ArgonBox>
        );
    }

    function list() {
        let listPush = []
        activity.map((row) => {
          let list = {
            title: <Function job={row.title} />,
            destination: <Function job={row.destination} />,
            description: <Function job={row.description} />,
            actual_date: <Function job={convertTZ(new Date(row.activity_date))} />,
            status: <Function job={row.status} />,
          }
          listPush.push(list)   
        })
        return listPush
    }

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
                <Card>
                  <ArgonBox pt={3} px={2}>
                    <Table columns={columns} rows={list()} />
                   </ArgonBox>
                </Card>
              </Grid>
              <Grid item xs={12} md={2}>

              </Grid>
            </Grid>
          </ArgonBox>
      </DashboardLayout>
  );
}

export default Activity;
