import React, { useEffect, useState } from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { useNavigate, useParams } from "react-router-dom";

import Grid from '@mui/material/Grid';
import TextField from '@mui/material/TextField';
import PropTypes from 'prop-types';
import CssBaseline from '@mui/material/CssBaseline';
import ArgonBox from "components/ArgonBox";
import ArgonButton from "components/ArgonButton";

// Select
import FormControl from '@mui/material/FormControl';
import Autocomplete from '@mui/material/Autocomplete';
import Box from '@mui/material/Box';

// Date
import dayjs from 'dayjs';
import Stack from '@mui/material/Stack';
import { LocalizationProvider } from '@mui/x-date-pickers/LocalizationProvider';
import { AdapterDayjs } from '@mui/x-date-pickers/AdapterDayjs';
import { DatePicker } from '@mui/x-date-pickers/DatePicker';

import { asyncGetScheduleById } from 'redux/update/action';

function Plan({ addSchedule }) { 
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const scheduleId = useSelector((state) => state?.schedulingID?.value);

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
    DataPeriod = [
      {
        id: '0',
        name: 'This time'
      },
      {
        id: '1',
        name: 'Monthly'
      },
      {
        id: '2',
        name: 'every 3 month'
      },
      {
        id: '3',
        name: 'every 4 month'
      },
      {
        id: '4',
        name: 'every 6 month'
      },
    ]
  } = useSelector((states) => states);

  const [id, setId] = useState(scheduleId);
  const [title, setTitle] = useState('');
  const [destination, setDestination] = useState('');
  const [planDate, setPlanDate] = React.useState(new Date());
  const [period, setPeriod] = React.useState(DataPeriod[0]);
  const [statusPeriod, setStatusPeriod] = React.useState(false);
  
  useEffect(() => {
    if(id == 'new'){
      dispatch(asyncGetScheduleById(null));
    } else {
      setStatusPeriod(true);
      dispatch(asyncGetScheduleById(id));    
    }     
  },[dispatch]);

  useEffect(() => {
    if(data.title && id != 'new'){
     setTitle(data.title); 
    } else {
      setTitle(''); 
    }  
  },[data.title]);

  useEffect(() => {
    if(data.destination && id != 'new'){
      setDestination(data.destination);
    } else {
      setDestination(''); 
    }  
  },[data.destination]);

  useEffect(() => {
    if(data.plan_date && id != 'new'){
      setPlanDate(new Date(data.plan_date));
    }  
  },[data.plan_date]);

  useEffect(() => {
    if(data.period && id != 'new'){
      setPeriod(DataPeriod[data.period]);
    }  else {
      setPeriod(DataPeriod[0]); 
    } 
  },[data.period]);

    function handleTitleChange({ target }) {
      setTitle(target.value);
    }
    
    function handleDestinationChange({ target }) {
        setDestination(target.value);
    }

    const handleChangePeriod = (event, newValue) => {
      setPeriod(DataPeriod[newValue.id]);
    };


    function clickAddSchedule() {
      if(title == '' ){
        return false
      }

      const newPlanDate = new Date(planDate)
      addSchedule(id, title, destination, newPlanDate, period.id);
      setTitle('');
      setDestination('');
      setPlanDate(new Date());
      setPeriod('');
    }

    function clickFinishSchedule() {
      if(title == '' ){
        return false
      }
      const newPlanDate = new Date(planDate)
      addSchedule(id, title, destination, newPlanDate, period.id);
      setTitle('');
      setDestination('');
      setPlanDate(new Date());
      setPeriod('');
      navigate('/scheduled')
    }

    return (
        <React.Fragment>
          <CssBaseline />
          
          <Grid container spacing={3}>
            <Grid item xs={12} sm={6}>
              <TextField
                required
                name="title"
                label="Title"
                value={title}
                onChange={handleTitleChange}
                fullWidth
                autoComplete="given-name"
                variant="standard"
                error={title.error}
                helperText={title.errorMessage}
              />
            </Grid>
            <Grid item xs={12} sm={6}>
              <TextField
                id="destination"
                name="destination"
                label="Destination"
                value={destination}
                onChange={handleDestinationChange}
                fullWidth
                autoComplete="location-name"
                variant="standard"
              />
            </Grid>
            <Grid item xs={12} sm={6}>              
              <LocalizationProvider dateAdapter={AdapterDayjs} >
                <Stack spacing={1}>
                  <DatePicker  
                    fullWidth                 
                    views={['year', 'month']}
                    openTo="year"
                    value={planDate}
                    onChange={(newValue) => {
                      setPlanDate(newValue);
                    }}
                    renderInput={(params) => <TextField {...params} 
                    variant='standard'
                    sx={{ mt: 2}}
                    helperText={null} />}
                  />
                </Stack>
              </LocalizationProvider>            
            </Grid>
            <Grid item xs={12} sm={6}>
            <FormControl variant="standard" sx={{ m: 0, width: '100%' }}>
              <Autocomplete
                  id="tags-standard"
                  options={DataPeriod}
                  getOptionLabel={(option) => option.name}
                  renderOption={(props, option) => (
                    <Box component="li" sx={{ '& > img': { mr: 2, flexShrink: 0 } }} {...props}>
                      {option.name}
                    </Box>
                  )}
                  readOnly={statusPeriod}
                  value={period}
                  onChange={handleChangePeriod}
                  renderInput={(params) => (
                    <TextField
                      {...params}
                      variant="standard"
                      label="Period"
                    />
                  )}
              />
            </FormControl>
            </Grid>
          </Grid>

          <ArgonBox sx={{ display: 'flex', justifyContent: 'flex-end' }}>
              <ArgonButton 
                variant="outlined"
                color="secondary"
                onClick={clickFinishSchedule}
                sx={{ mt: 3, ml: 1 }}
              >
                To be continue
              </ArgonButton>
              <ArgonButton
                  variant="contained"
                  color="info"
                  onClick={clickAddSchedule}
                  sx={{ mt: 3, ml: 1 }}
                >
                  Next
                </ArgonButton>
            </ArgonBox>
        </React.Fragment>
    )
}

Plan.propTypes = {
  addSchedule: PropTypes.func.isRequired,
};

export default Plan;