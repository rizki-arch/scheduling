import React, { useEffect, useState } from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { Link, useParams } from "react-router-dom";

// porp-types is a library for typechecking of props
import PropTypes from "prop-types";

// @mui material components
import Card from "@mui/material/Card";
import Stepper from '@mui/material/Stepper';
import Step from '@mui/material/Step';
import StepLabel from '@mui/material/StepLabel';

// Dashboard MUI components
import ArgonBox from "components/ArgonBox";
import ArgonTypography from "components/ArgonTypography";


import Plan from './plan';
import Confirm from './confirm';
import Scheduled from './scheduled';

// Data
import UserService from "utils/keycloak";
import { useSchedule } from 'hook/useSchedule';
import { localString } from 'utils/datetime';

function Wizard({ title, height}) {
  const scheduleId = useSelector((state) => state?.schedulingID?.value);

  const {
    createSchedule,
    updateSchedule
  } = useSchedule(`/api/schedule/${scheduleId}`);

  const [activeStep, setActiveStep] = React.useState(0);
  const dispatch = useDispatch();
  
  const steps = ['PLAN', 'CONFIRM', 'SCHEDULE'];

  function getStepContent(step) {
    switch (step) {
      case 0:
        return <Plan addSchedule={onAddSchedule} />
      case 1:
        return <Confirm handleNext={handleNext} handleBackPage={handleBackPage}/>
      case 2:
        return <Scheduled addScheduled={onAddScheduled} handleBackPage={handleBackPage}/>
      default:
        return 'Unknown step'
    }
  }

  const onAddSchedule = async (id, title, destination, planDate, period) => {

    if(id == 'new'){ 
      const data = { 
        title, 
        destination, 
        plan_date: localString(planDate), 
        period, 
        status: 'PLAN', 
        email: UserService.getUsername().email, 
        created_id: UserService.getUsername().sub, 
        id_activity: 1,
        id_product_service: 1,
        roles: 'user'
      };

      await createSchedule({path:`/api/schedule`, data: data})
      setActiveStep(activeStep + 1) 
    } else {
      const update = { 
        title, 
        destination,
        plan_date: planDate,
        period,
        updated_id: UserService.getUsername().sub
      };

      updateSchedule({path:`/api/schedule/${id}`, data: update})
      setActiveStep(activeStep + 1)
    }
  };

  const handleNext = () => {
    setActiveStep(activeStep + 1)
  };

  const onAddConfirm = (plan) => {
    setActiveStep(activeStep + 1)
  };

  const onAddScheduled = () => {
    setActiveStep(activeStep + 1)
  };

  const handleBackPage = () => {
    setActiveStep(activeStep - 1)
  };

  return (
  <Card>
    <ArgonBox p={2}>
      <ArgonBox mb={2}>
        <ArgonTypography component="div" variant="button" fontWeight="regular" color="text">
            <Stepper activeStep={activeStep} alternativeLabel sx={{ pt: 0, pb: 2 }}>
                {steps.map((label) => (
                  <Step key={label}>
                    <StepLabel>{label}</StepLabel>
                  </Step>
                ))}
            </Stepper>
            {activeStep === steps.length ? (
              <React.Fragment>
                <ArgonTypography variant="h5" gutterBottom>
                  Scheduling complete.
                </ArgonTypography>
                <ArgonTypography variant="subtitle1">
                <Link to='/activity'>Check detail. </Link>
                </ArgonTypography>
              </React.Fragment>
            ) : (
              <React.Fragment>
                {getStepContent(activeStep)}
              </React.Fragment>
            )}
        </ArgonTypography>
      </ArgonBox>
    </ArgonBox>
  </Card>
  );
}

Wizard.defaultProps = {
  title: "",
  height: "19.125rem",
};

Wizard.propTypes = {
  title: PropTypes.string,
  height: PropTypes.oneOfType([PropTypes.string, PropTypes.number]),
};

export default Wizard;