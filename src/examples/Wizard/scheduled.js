import React, { useEffect, useState } from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { useParams } from "react-router-dom";
import Grid from '@mui/material/Grid';
import PropTypes from 'prop-types';
import CssBaseline from '@mui/material/CssBaseline';
import ArgonBox from "components/ArgonBox";
import ArgonButton from "components/ArgonButton";

// Components
import Additional from './components/additional'
import Documentation from './components/documentation'
import Setting from './components/setting'
import UserService from "utils/keycloak";

// Data
import { resetScheduling } from 'redux/scheduling/scheduling';
import { asyncPopulateAdditional } from 'redux/additional/action';
import { asyncReportSchedule, asyncUpdateSchedule, asyncCreateProject, asyncProject } from 'redux/schedule/action';
import { useSchedule } from 'hook/useSchedule';

function Scheduled({ addScheduled, handleBackPage }) {
  const scheduleId = useSelector((state) => state?.schedulingID?.value);
  const dispatch = useDispatch();

  const {
    schedule,
    updateSchedule
  } = useSchedule(`/api/schedule/${scheduleId}`);

  const {
      data = { 
        destination: null,
        email: null,
        id: null,
        period: null,
        plan_date: null,
        status: null,
        title: null
      },
      activity = [],
    } = useSelector((states) => states);
    
  const [assignment, setAssignment] = useState([]);

  useEffect(() => {
      dispatch(asyncReportSchedule({id:scheduleId}))
      .then((responseData) => {
        setAssignment(responseData)
      })
      .catch((error) => {
        console.log('Error in dispatching asyncProcessGetData:', error.message);
      });
  }, [dispatch]);

  const [people, setPeople] = useState([]);
  const [access, setAccess] = useState([]);

  useEffect(() => {
    const transformedData = assignment.map(item => ({
      id: item.email,
      email: item.email,
      name: item.name,
      position: "",
      task: ""
    }));

    const emailData = transformedData.filter((item, index, self) =>
      index === self.findIndex((t) => (
        t.email === item.email
      ))
    );

    const transforAcces = assignment.map(item => ({
      email: item.email,
      name: item.name,
      role: [
        {
          name: "read"
        }
      ],
    }));

    const AddAccess = [
      ...transforAcces,
      {
        id: UserService.getUsername().email,
        email: UserService.getUsername().email,
        name: UserService.getUsername().name,
        position: "",
        task: ""
      }
    ]

    const groupAccess = AddAccess.filter((item, index, self) =>
      index === self.findIndex((t) => (
        t.email === item.email
      ))
    );

    setAccess(groupAccess)
    setPeople(emailData)
}, [assignment]);
 
const [project, setProject] = useState([]);
useEffect(() => {
  const fetchData = async () => {
    const data = await asyncProject(scheduleId)
    setProject(data)
  };
    
  fetchData();
}, []);
 
  const dates = activity.map(item => new Date(item.activity_date));
  
  function clickNextDone() {
    const data = { 
      status:'SCHEDULED', 
      updated_id: UserService.getUsername().sub
    };
    updateSchedule({path:`/api/schedule/${scheduleId}`, data: data})

    addScheduled();
    console.log(schedule)
    const obj = {
      product_service: schedule?.id_ref?.service ? schedule?.id_ref?.service : 'LAB',
      schedule_id: scheduleId,
      name: schedule.title,
      activity: schedule?.id_ref?.activity ? schedule?.id_ref?.activity : schedule.title,
      from: "Mutuagung Lestari",
      customer: schedule.destination,
      opening: new Date(Math.min(...dates)),
      closing: new Date(Math.max(...dates)),
      due_date: "",
      progress: 0,
      status: "started",
      template_id: "",
      img_project: "",
      header: "",
      footer: "",
      sub_footer: "",
      reviewer: {},
      rating_notes: [],
      chapters: [],
      team: people,
      access: access
    }
console.log(obj)
    if(project.length <= 0){
      asyncCreateProject(obj)
    }

    dispatch(resetScheduling());
  }

  const handleBack = () => {
    handleBackPage()
  };

  const {
    additional = [],
  } = useSelector((states) => states);

  useEffect(() => {
    if(scheduleId == 'new'){
      console.log('add new')
    } else {
      dispatch(asyncPopulateAdditional(scheduleId));   
    }   
  },[dispatch, scheduleId]);

    return (
        <React.Fragment>
          <CssBaseline />
            <Grid container spacing={2}>
              <Grid item xs={12} sm={12}>
                <Additional plan={scheduleId} data={additional}/>
              </Grid>
              {/* <Grid item xs={12} sm={12}>
                <Documentation plan={scheduleId}/>
              </Grid> */}
              <Grid item xs={12} sm={12}>
                <Setting plan={scheduleId}/>
              </Grid>
            </Grid>
            <ArgonBox sx={{ display: 'flex', justifyContent: 'flex-end' }}>
              <ArgonButton 
                variant="outlined"
                color="secondary"
                onClick={handleBack}
                sx={{ mt: 3, ml: 1 }}
              >
                Back
              </ArgonButton>
              <ArgonButton
                variant="contained"
                color="info"
                onClick={clickNextDone}
                sx={{ mt: 3, ml: 1 }}
              >
                Done
              </ArgonButton>
            </ArgonBox>
          
        </React.Fragment>
    )
}

Scheduled.propTypes = {
  addScheduled: PropTypes.func.isRequired,
};

export default Scheduled;