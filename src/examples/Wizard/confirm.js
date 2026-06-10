import React, { useEffect, useState } from 'react';
import { useSelector, useDispatch } from 'react-redux';
import Grid from '@mui/material/Grid';
import TextField from '@mui/material/TextField';
import Checkbox from '@mui/material/Checkbox';
import PropTypes from 'prop-types';
import Box from '@mui/material/Box';
import FormControlLabel from '@mui/material/FormControlLabel';
import Divider from '@mui/material/Divider';
// react-perfect-scrollbar component
import PerfectScrollbar from "react-perfect-scrollbar";
import "react-perfect-scrollbar/dist/css/styles.css";
// Dialog
import Dialogs from "examples/Dialogs";

import IconButton from '@mui/material/IconButton';
import DeleteForeverIcon from '@mui/icons-material/DeleteForever';
import { createTheme, ThemeProvider, styled } from '@mui/material/styles';

// card
import Card from '@mui/material/Card';
import CardHeader from '@mui/material/CardHeader';
import CardContent from '@mui/material/CardContent';
import CardActions from '@mui/material/CardActions';
import Typography from '@mui/material/Typography';
import { red, green } from '@mui/material/colors';
import ExpandMoreIcon from '@mui/icons-material/ExpandMore';
import Chip from '@mui/material/Chip';
import Stack from '@mui/material/Stack';
import FaceIcon from '@mui/icons-material/Face';
import ModeEditIcon from '@mui/icons-material/ModeEdit';
import ArgonBox from "components/ArgonBox";
import ArgonButton from "components/ArgonButton";
import FullScreenDialog from 'examples/Dialogs/Full_screen'

import Collapse from '@mui/material/Collapse';
import Snackbar from '@mui/material/Snackbar';
import Button from '@mui/material/Button';
import {
  Paper
} from "@mui/material"
// Select
import { lighten, darken } from '@mui/system';
import CircularProgress from '@mui/material/CircularProgress';
// Date
import dayjs from 'dayjs';
import isSameOrBefore from "dayjs/plugin/isSameOrBefore";
dayjs.extend(isSameOrBefore);
import { LocalizationProvider } from '@mui/x-date-pickers/LocalizationProvider';
import { AdapterDayjs } from '@mui/x-date-pickers/AdapterDayjs';
import { StaticDatePicker, DatePicker } from '@mui/x-date-pickers';

import ArgonTypography from "components/ArgonTypography";

// Utils
import { convertTZ, convertDate } from 'utils/datetime';
import UserService from "utils/keycloak";

import {
  ToggleButton,
  ToggleButtonGroup
} from "@mui/material";

// Data
import { asyncPopulateUserByGroup } from 'redux/user/action';
import { asyncPopulatePlan, asynInjectPlan } from 'redux/plan/action';
import { asyncPopulateActivity, asyncAddActivity, asyncUpdateActivity, asyncDeleteActivity } from 'redux/activity/action';
import { asyncAddParticipants } from 'redux/confirmed/action';
import { asyncUpdateSchedule } from 'redux/schedule/action';
import { asyncPopulateUserActivity, asyncDeleteUserActivity } from 'redux/userActivity/action'
import { asyncPopulateInventoryTools, asyncAddInventory } from 'redux/inventory/action'
import { asyncGetScheduling, asyncAddScheduling } from 'redux/scheduling/action'

import { useResource } from 'hook/useResource';
import { useSchedule } from 'hook/useSchedule';
import { useProfession } from 'hook/useProfession';
import { usePosition } from 'hook/usePosition';
 
function sleep(delay = 0) {
  return new Promise((resolve) => {
    setTimeout(resolve, delay);
  });
}

function Confirm({ handleNext, handleBackPage }) { 
  const theme = createTheme({
    form: {
      width: '100%',
      padding: '2px',
      margin: 'auto',
      marginTop: '1px',
    },
  });

  const defaultProps = {
    bgcolor: 'background.paper',
    border: 1,
    style: { width: '100%' },
  };

  const scheduleId = useSelector((state) => state?.schedulingID?.value);
  
  const {
    schedule,
    isLoading,
    updateSchedule
  } = useSchedule(`/api/schedule/${scheduleId}`);

  const serviceId = schedule?.id_ref?.id_pc;
  const { resource } = useResource(serviceId);
  const { profession } = useProfession(serviceId);

  const {
    position,
  } = usePosition(serviceId);

// -----------------------------------------------------------------------------------------------

  const [fullScreen, setFullScreen] = useState(false);
  const [schedulingId, setSchedulingId] = useState('');

  const handleOpenFullScreen =  async(value) => {
    const dataSchedule = await asyncGetScheduling(scheduleId);

    if(dataSchedule.length <= 0) {
      let schedule_id = await asyncAddScheduling({
        title: 'scheduling',
        destination: 'sampling',
        description: 'penjadwalan pemakaian alat',
        plan_date: new Date(),
        org_id: process.env.REACT_APP_SCHEDULE,
        status: 'scheduled',
        email: '',
        created_id: UserService.getUsername().name,
        ticket: scheduleId
      });
      setSchedulingId(scheduleId)
    }
    setSchedulingId(scheduleId)

    setFullScreen(true);
  }

  async function handlerAddTools ( ...args ) {
    await dispatch(asyncAddInventory( ...args ));   
  };

  const handleCloseFullScreen = (value) => {
    setSchedulingId('')
    setFullScreen(false);
  }

  const dispatch = useDispatch();

  const [scrollYSuppressed, setScrollYSuppressed] = useState(false);
  
  const {
    users = [],
    activity = [],
    user_activity = [],
    data = [],
  } = useSelector((states) => states);

  const [resources, setResources] = useState([]);
  useEffect(() => {
    const newResources = users.map((data) => ({
      resource_employee_id: data.id_employee,
      resource_id: data.id,
      resource_name: data.name,
      resource_type: data.profession,
      email: data.email,
      sppd: [
        {
          position_id: data.id,
          position_name: data.profession,
          profession_id: data.id,
          profession_name: data.profession,
          currency_id: 92,
          currency: 'IDR',
          currency_name: 'Rupiah',
          currency_symbol: 'Rp',
          location: 'Indonesia',
          region_id: '',
          region_name: '',
          value: ''
        }
      ]
    }));
    
    setResources(newResources);
  }, [users]);

  const handleChangePlan = (event, newValue) => {
    setSingleDate(newValue.plan_date);
    dispatch(asyncPopulateActivity(newValue.id));
  };

  useEffect(() => {
    if(scheduleId == 'new'){
      dispatch(asyncPopulateActivity(null));  
    } else {
      dispatch(asyncPopulateActivity(scheduleId));    
    }   
  },[dispatch, scheduleId]);

  useEffect(() => {
    dispatch(asyncPopulateUserByGroup());   
  }, [dispatch]);

    const [singleDate, setSingleDate] = useState(dayjs(new Date()));
    const [startDate, setStartDate] = useState(null);
    const [endDate, setEndDate] = useState(null);
    const [selectedDates, setSelectedDates] = useState([]);
    const [open, setOpen] = React.useState(false); 
    const [mode, setMode] = useState("single");

    const handleModeChange = (_, newMode) => {
      if (newMode !== null) setMode(newMode);
    };

    const changeDate = async (date) => {
      const month = date.$M+1
      const isoDate = new Date(`${date.$y} ${month} ${date.$D} 00:00 UTC`).toISOString();
      console.log(scheduleId)
      if(scheduleId != ''){
        await dispatch(asyncAddActivity({ isoDate, plan: scheduleId }));
        dispatch(asyncPopulateActivity(scheduleId));
        setSingleDate(date)
      } else {
        setSingleDate(date)
      }   
    }

    const handleRangeChange = async (start, end) => {
      if (start && end) {
        const promises = [];
        const dates = [];
        let current = dayjs(start);

        while (current.isSameOrBefore(dayjs(end))) {
          const formatted = current.format("YYYY-MM-DD");
          dates.push(formatted);

          const month = current.month() + 1;
          const isoDate = new Date(`${current.year()} ${month} ${current.date()} 00:00 UTC`).toISOString();

          promises.push(dispatch(asyncAddActivity({ isoDate, plan: scheduleId })));

          current = current.add(1, "day");
        }

        await Promise.all(promises);
        dispatch(asyncPopulateActivity(scheduleId));
        setSelectedDates(dates);
      }
    };

    const bgImage = "";
    const sampleContainer = {
        maxHeight: "420px"
    };

    const [checkAll, setCheckAll] = React.useState([]);

    useEffect(() => {
      if(data.plan_date){
        setSingleDate(data.plan_date);
      }   
    },[data.plan_date]);

    const handleDeleteCard =async value => {
      await dispatch(asyncDeleteActivity({ value }));
      dispatch(asyncPopulateActivity(scheduleId));
    }

    const [openDialog, setOpenDialog] = React.useState(false);
    const [activityId, setActivityId] = React.useState('');
    const [defaulDesc, setDesc] = React.useState('');

    const [openDialogInventory, setOpenDialogInventory] = React.useState(false);

    const handleOpen = (value, description) => {
      setDesc(description)
      setActivityId(value);
      setOpenDialog(true);
    }

    const handleOpenInventory = (value) => {
      setOpenDialogInventory(true);
    }

    const handleCloseInventory = () => {
      setOpenDialogInventory(false);
    };
   
    const handleClose = () => {
      dispatch(asyncPopulateActivity(scheduleId));
      setOpenDialog(false);
      
    };

    const handleSaveActivity = async (description) => {
      await dispatch(asyncUpdateActivity({ description, activityId }));
      setActivityId('');
      dispatch(asyncPopulateActivity(scheduleId));
    };

    // Card 
    const ExpandMore = styled((props) => {
      const { expand, ...other } = props;
      return <IconButton {...other} />;
    })(({ theme, expand }) => ({
      transform: !expand ? 'rotate(0deg)' : 'rotate(180deg)',
      marginLeft: 'auto',
      transition: theme.transitions.create('transform', {
        duration: theme.transitions.duration.shortest,
      }),
    }));

    const [expanded, setExpanded] = React.useState('');

    async function handleExpandClick (id) {
      if(expanded == id){
        setExpanded('');
      } else { 
        await dispatch(asyncPopulateUserActivity(id));
        setExpanded(id);
      }     
    };

    function clickNextConfirm() {
      if(scheduleId != ''){
        handleNext();
        const data = { 
          status:'CONFIRMED', 
          updated_id: UserService.getUsername().sub
        };
        updateSchedule({path:`/api/schedule/${scheduleId}`, data: data})
      }    
    }

    function clickNext() {
      if(scheduleId != ''){
        handleNext();
      }     
    }

    async function handleDelete (id_user_activity, id_actual_activity) {
      await dispatch(asyncDeleteUserActivity(id_user_activity));
      dispatch(asyncPopulateUserActivity(id_actual_activity));
    };

    const handleChange = (event) => {
      setAll(true);
    };

    function clickSetParticipant(resource) {
      if(checkAll.length == 0){

      } else {
        const arr = []
        checkAll.map(obj => (
          resource.map((row) => {
            let data = {
              name: row.resource_name,
              id_employee: row.resource_employee_id,
              id_actual_activity: obj.id,
              email: row.email ? row.email : UserService.getUsername().email,
              phone: '',
              created_id: UserService.getUsername().sub,
              detail: row
            }
            arr.push(data)
          })
        ))
         
        dispatch(asyncAddParticipants(arr));
        setOpen(true);
        setFullScreen(false);
      }
    };

    const onCloseClickHandler = (event) => {
      setOpen(false);
    };

    const CustomSnackbar = (props) => (
      <Snackbar
          autoHideDuration={2000}
          open={open}
          onClose={onCloseClickHandler}
          anchorOrigin={{ horizontal: 'center', vertical: 'top' }}
          children={props.children}
      >
      </Snackbar>
    );

    const GroupHeader = styled('div')(({ theme }) => ({
      position: 'sticky',
      top: '-8px',
      padding: '4px 10px',
      color: theme.palette.primary.main,
      backgroundColor:
        theme.palette.mode === 'light'
          ? lighten(theme.palette.primary.light, 0.85)
          : darken(theme.palette.primary.main, 0.8),
    }));
    
    const GroupItems = styled('ul')({
      padding: 0,
    });

    const handleCheckAll = (e) => {
      if (e.target.checked) {
        const allIds = activity.map((item) => ({ id: item.id }));
        setCheckAll(allIds);
      } else {
        setCheckAll([]);
      }
    };

  return (
    <React.Fragment key={2}>
      <Grid container spacing={2} mb={3} >
        <Grid item xs={12} sm={12}>
          <Paper
            sx={{
              p: 3,
              borderRadius: 2,
              background: "linear-gradient(135deg, #0d47a1 0%, #1565c0 100%)",
              color: "#fff",
              boxShadow: "0 4px 20px rgba(13, 71, 161, 0.15)",
            }}
          >
            <Grid container spacing={3}>
              <Grid item xs={12} sm={6} md={3}>
                <Box>
                  <Typography variant="body2" sx={{ opacity: 0.8, display: "block", mb: 0.5 }}>
                    Title
                  </Typography>
                  <Typography variant="body2" sx={{ fontWeight: 700 }}>
                    {schedule.title}
                  </Typography>
                </Box>
              </Grid>
              <Grid item xs={12} sm={6} md={3}>
                <Box>
                  <Typography variant="body2" sx={{ opacity: 0.8, display: "block", mb: 0.5 }}>
                    Destination
                  </Typography>
                  <Typography variant="body2" sx={{ fontWeight: 700 }}>
                    {schedule.destination}
                  </Typography>
                </Box>
              </Grid>
              <Grid item xs={12} sm={6} md={4}>
                <Box>
                  <Typography variant="body2" sx={{ opacity: 0.8, display: "block", mb: 0.5 }}>
                    Plan Date
                  </Typography>
                  <Typography variant="body2" sx={{ fontWeight: 700 }}>
                    {convertTZ(new Date(schedule.plan_date))}
                  </Typography>
                </Box>
              </Grid>
              <Grid item xs={12} sm={6} md={2}>
                <Box>
                  <Typography variant="body2" sx={{ opacity: 0.8, display: "block", mb: 0.5 }}>
                    Status
                  </Typography>
                  <Typography variant="body2" sx={{ fontWeight: 700 }}>
                    {schedule.status}
                  </Typography>
                </Box>
              </Grid>
            </Grid>
          </Paper>
        </Grid>
      </Grid>
          <Box
            sx={{
              display: "flex",
              gap: 2,
              p: 1,
              border: "1px solid #ccc",
              borderRadius: 4,
              backgroundColor: "#fff",
              width: "100%"
            }}
          >
            <Grid container spacing={1} alignItems="stretch">              
              <Grid item xs={12} sm={6} sx={{ height: '100%' }}>
                <Box
                  sx={{
                    display: "flex",
                    flexDirection: "column",
                    gap: 2,
                    p: 2,
                    border: "1px solid #ccc",
                    borderRadius: 2,
                    backgroundColor: "#fff",
                    width: "100%",
                    height: 510,
                    overflow: "auto",
                  }}
                >
                  <LocalizationProvider dateAdapter={AdapterDayjs}>
                    <Box sx={{ mb: 2 }}>
                      <ToggleButtonGroup
                        value={mode}
                        exclusive
                        onChange={handleModeChange}
                        aria-label="Date mode"
                      >
                        <ToggleButton value="single">Single</ToggleButton>
                        <ToggleButton value="range">Range</ToggleButton>
                      </ToggleButtonGroup>
                    </Box>
                    {mode === "single" ? (
                      <StaticDatePicker
                        displayStaticWrapperAs="desktop"
                        value={singleDate}
                        onChange={changeDate}
                        componentsProps={{
                          actionBar: { actions: ["today"] },
                        }}
                        renderInput={(params) => <TextField {...params} />}
                      />
                    ) : (
                      <Box sx={{ display: "flex", gap: 2 }}>
                        <DatePicker
                          label="Start Date"
                          value={startDate}
                          onChange={(date) => {
                            setStartDate(date);
                            handleRangeChange(date, endDate);
                          }}
                          renderInput={(params) => <TextField {...params} />}
                        />
                        <DatePicker
                          label="End Date"
                          value={endDate}
                          onChange={(date) => {
                            setEndDate(date);
                            handleRangeChange(startDate, date);
                          }}
                          renderInput={(params) => <TextField {...params} />}
                        />
                      </Box>
                    )}
                  </LocalizationProvider>  
                </Box>                       
              </Grid>
              
              
              <Grid item xs={12} sm={6} sx={{ height: '100%' }}>
                <Box
                  sx={{
                    display: "flex",
                    flexDirection: "column",
                    gap: 2,
                    p: 2,
                    border: "1px solid #ccc",
                    borderRadius: 2,
                    backgroundColor: "#fff",
                    width: "100%",
                    height: 510,
                  }}
                >
                  <form theme={theme} noValidate>
                    <Grid container spacing={2} mb={3}>
                      <Grid 
                        item 
                        xs={12}
                      >   
                        <Box
                          sx={{
                            display: "flex",
                            alignItems: "center",
                            justifyContent: "space-between",
                            mb: 1,
                          }}
                        >
                          <FormControlLabel 
                            control={
                              <Checkbox 
                                onChange={handleCheckAll}
                                checked={checkAll.length === activity.length && activity.length > 0}
                                indeterminate={checkAll.length > 0 && checkAll.length < activity.length}
                              />
                            } 
                            label="Check All" 
                          />
                          <Button
                            variant="outlined"
                            color="info"
                            size="small"
                            disabled={checkAll.length === 0}
                            onClick={() => handleOpenFullScreen(checkAll)}
                            sx={{
                              color: (theme) => theme.palette.info.main,
                              borderColor: (theme) => theme.palette.info.main,
                            }}
                          >
                            Additional
                          </Button>
                        </Box>
                        <Divider />                 
                        <PerfectScrollbar
                            style={sampleContainer}
                                options={{ suppressScrollY: scrollYSuppressed }}
                                onScrollY={(container) =>
                                  console.log(`scrolled to: ${container.scrollTop}.`)
                            }
                          >
                            {activity.map((element, index) => (
                              <Card key={index} sx={({ functions: { linearGradient, rgba }, palette: { gradients } }) => ({
                                backgroundImage: `${linearGradient(
                                rgba('#FFFFFF', 0.75),
                                rgba('#DFDFDF', 0.75)
                                )}, url(${bgImage})`,
                                boxShadow: 1,
                                m: 1,
                                backgroundSize: "cover",
                                backgroundPosition: "center",
                                })}
                              >
                              <CardHeader
                                avatar={
                                  <Checkbox
                                      color="primary"
                                      sx={{ borderColor: 'primary.main' }}
                                      // value={checkAll}
                                      checked={checkAll.some((obj) => obj.id === element.id)}
                                      onChange={(e) => {
                                        if (e.target.checked) {
                                          setCheckAll([
                                            ...checkAll,
                                            {
                                              id: element.id,
                                            },
                                          ]);
                                        } else {
                                          setCheckAll(
                                            checkAll.filter((obj) => obj.id !== element.id),
                                          );
                                        }
                                      }}
                                      inputProps={{ 'aria-label': 'secondary checkbox' }}
                                    />
                                }
                              
                                title="Activity Date"
                                subheader={convertDate(new Date(element.activity_date))}
                              />
                              <CardContent>
                                <TextField
                                  id="outlined-password-input"
                                  type="text"
                                  variant="outlined"
                                  value={element.description}
                                  fullWidth
                                  InputProps={{
                                    readOnly: true,
                                  }}
                                />
                              </CardContent>
                              <CardActions disableSpacing>
                                <IconButton aria-label="save" onClick={() => handleOpen(element.id, element.description)}>
                                    <ModeEditIcon sx={{ color: green[900] }}/>
                                </IconButton>
                                <Dialogs status={openDialog} desc={defaulDesc} handleClose={handleClose} handleSave={handleSaveActivity}/>

                                <IconButton aria-label="delete" onClick={() => handleDeleteCard(element.id)}>
                                    <DeleteForeverIcon sx={{ color: red[900] }}/>
                                </IconButton>

                                <FullScreenDialog 
                                  action={fullScreen}
                                  handleCloseFullScreen={handleCloseFullScreen}
                                  schedulingId={schedulingId}
                                  users={resource}
                                  resources={resources}
                                  clickSetParticipant={clickSetParticipant}
                                  checkAll={checkAll}
                                  activity={activity}
                                  schedule={schedule}
                                  profession={profession}
                                  position={position}
                                />

                                <ExpandMore
                                  expand={expanded === element.id}
                                  onClick={() => handleExpandClick(element.id)}
                                  aria-label="show more"
                                >
                                  <ExpandMoreIcon />
                                </ExpandMore>
                              </CardActions>
                              <Collapse in={expanded === element.id} timeout="auto" unmountOnExit>
                                <CardContent>
                                  <Typography paragraph>Participants:</Typography>
                                  <Stack spacing={1}>
                                    {user_activity.map(item => (
                                      <ArgonTypography color="white"><Chip
                                      label={item.name}
                                      onDelete={() => handleDelete(item.id, element.id)}
                                      icon={<FaceIcon />} /></ArgonTypography>                                   
                                    ))
                                  }
                                  </Stack>   
                                </CardContent>
                              </Collapse>
                            </Card>
                            ))}
                          </PerfectScrollbar>                     
                      </Grid>                     
                    </Grid>
                  </form>
                </Box>
              </Grid>              
            </Grid>
          </Box>

          <ArgonBox sx={{ display: 'flex', justifyContent: 'flex-end' }}>
            <ArgonButton 
              variant="outlined"
              color="secondary"
              onClick={handleBackPage}
              sx={{ mt: 3, ml: 1 }}
            >
              Back
            </ArgonButton>
            <ArgonButton 
              variant="outlined"
              color="secondary"
              onClick={clickNextConfirm}
              sx={{ mt: 3, ml: 1 }}
            >
              Next & Confirm
            </ArgonButton>
            <ArgonButton
              variant="contained"
              color="info"
              onClick={clickNext}
              sx={{ mt: 3, ml: 1 }}
            >
              Next
            </ArgonButton>
        </ArgonBox>
        </React.Fragment>
    )
}

Confirm.propTypes = {
  handleNext: PropTypes.func.isRequired,
};

export default Confirm;