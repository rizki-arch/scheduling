import React, { useEffect, useState } from "react";
import { useSelector, useDispatch } from 'react-redux';
import {
  useParams
} from "react-router-dom";

// @mui material components
import Grid from "@mui/material/Grid";

// Argon Dashboard 2 MUI components
import ArgonBox from "components/ArgonBox";

// Argon Dashboard 2 MUI example components
import DashboardLayout from "examples/LayoutContainers/DashboardLayout";
import ProfileInfoCard from "examples/Cards/InfoCards/ProfileInfoCard";
import ProfilesList from "examples/Lists/ProfilesList";

// Overview page components
import Header from "layouts/profile/components/Header";
import PlatformSettings from "layouts/profile/components/PlatformSettings";

// Data
import profilesListData from "layouts/profile/data/profilesListData";
import { asyncPopulateUser } from 'redux/user/action';
import { asyncPopulateCompetency } from 'redux/competency/action';


const bgImage =
  "https://raw.githubusercontent.com/creativetimofficial/public-assets/master/argon-dashboard-pro/assets/img/profile-layout-header.jpg";

function Overview() {
  let {userId} = useParams();
  const dispatch = useDispatch();
  const {
      users = [],
      competency = [],
      certificate = []
  } = useSelector((states) => states);

  useEffect(() => {
    dispatch(asyncPopulateUser(userId));
    dispatch(asyncPopulateCompetency(userId));
 }, [dispatch]);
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
      <Header user={users}/>
      <ArgonBox mt={5} mb={3}>
        <Grid container spacing={3}>
          
          <Grid item xs={12} md={6} xl={4}>
            <ProfileInfoCard
              title="profile information"
              info={{
                email: users.email_2,
                phone: users.phone_1,
                location: users.add_domisili,
              }}
            />
          </Grid>
          <Grid item xs={12} md={6} xl={4}>
            <PlatformSettings title="Competency" data={competency}/>
          </Grid>
          <Grid item xs={12} xl={4}>
            <ProfilesList title="training" profiles={certificate} />
          </Grid>
        </Grid>
      </ArgonBox>
    </DashboardLayout>
  );
}

export default Overview;
