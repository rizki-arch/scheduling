import React, { useEffect, useState } from "react";
import { useSelector, useDispatch } from 'react-redux';
// @mui material components
import Grid from "@mui/material/Grid";

// Dashboard MUI components 
import Calendar from "examples/FullCalendar"; 
 
// page components
import BaseLayout from "layouts/scheduled/components/BaseLayout";

// Data
import { asyncPopulateSchedule } from 'redux/schedule/action'
 
function Scheduled() {
  const [step, setStep] = useState(0);

  const {
      schedule = [],
  } = useSelector((states) => states);

  const dispatch = useDispatch();
    useEffect(() => {
      dispatch(asyncPopulateSchedule({step}));
    }, [dispatch]);

  const handleSetStepValue = (newValue) => {
      setStep(newValue);
      dispatch(asyncPopulateSchedule({step:newValue}));
  }

  const onLoadSchedule = () => {
    dispatch(asyncPopulateSchedule({step}));
  }; 

  return (
    <BaseLayout stickyNavbar stepValue={handleSetStepValue}>
      <Grid container>
        <Grid item xs={12} md={2}>

        </Grid>
        <Grid item xs={12} md={8}>
          <Calendar
            data={schedule}
            loadSchedule={onLoadSchedule}
            content='2'
          />
        </Grid>
        <Grid item xs={12} md={2}>

        </Grid>
      </Grid>
    </BaseLayout>
  );
}
 
export default Scheduled;
