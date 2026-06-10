// @mui material components
import Grid from "@mui/material/Grid";

// page components
import Layout from "./layout";
import Wizard from "examples/Wizard";


function Add() {
 
  return (
    <Layout stickyNavbar>
      <Grid container spacing={3}>
        <Grid item xs={12} md={2}>

        </Grid>
        <Grid item xs={12} md={8}>
          <Wizard
              title="Schedule"
          />
        </Grid>
        <Grid item xs={12} md={2}>

        </Grid>
      </Grid>
    </Layout>
  );
}

export default Add;
