import React, { useEffect, useState } from 'react';
import PropTypes from "prop-types";
import {Link} from 'react-router-dom';
import { useSelector, useDispatch } from 'react-redux';
import { styled } from '@mui/material/styles';
// @mui material components
import Icon from "@mui/material/Icon";
import IconButton from '@mui/material/IconButton';
import Switch from "@mui/material/Switch";
import Divider from '@mui/material/Divider';
import Accordion from '@mui/material/Accordion';
import AccordionSummary from '@mui/material/AccordionSummary';
import AccordionDetails from '@mui/material/AccordionDetails';
import Collapse from '@mui/material/Collapse';
import Card from '@mui/material/Card';
import CardContent from '@mui/material/CardContent';
import CardHeader from '@mui/material/CardHeader';
import CardActions from '@mui/material/CardActions';
import Button from '@mui/material/Button';
import Grid from "@mui/material/Grid";
import Avatar from '@mui/material/Avatar';
import { red, blue } from '@mui/material/colors';
// MUI components
import ArgonBox from "components/ArgonBox";
import ArgonTypography from "components/ArgonTypography";
import ArgonButton from "components/ArgonButton";
import {Assignment, AttachFile, FileCopy, PlaylistAddCircle} from '@mui/icons-material';
// MUI contexts
import { useArgonController } from "context";
import UserService from "utils/keycloak";
// Utils
import { convertTZ, monthYear } from 'utils/datetime';
import { CompressOutlined } from "@mui/icons-material";
// Data
import { addNotificationService, updateUserActivity } from 'redux/services/action'
import { asyncApprovalFinal } from 'redux/approval/action'

function List({ title, destination, plan, status, scheduleId, google }) {
  const dispatch = useDispatch();
  const [rememberMe, setRememberMe] = useState(google);
  const [expanded, setExpanded] = React.useState('');
  const [condition, setStatus] = React.useState(false);
  const [controller] = useArgonController();
  const { darkMode } = controller;

  const {
    approval = [],
  } = useSelector((states) => states);

  useEffect(() => {
    dispatch(asyncApprovalFinal(scheduleId));
  }, [dispatch]);

  useEffect(() => {
    const hasTrueStatus = approval.some(item => item.status === true);
    console.log("Data:", approval);
    console.log("Has true status?", hasTrueStatus); 
    if (hasTrueStatus) {
      console.log("✅ Triggering setStatus(true)");
      setStatus(true);
    }
  }, [approval]);

  const handleSetCalendar = async (plan)=>{
    setRememberMe(!rememberMe)    
    if(!rememberMe){
      dispatch(addNotificationService({ title, destination, scheduleId}));
      dispatch(updateUserActivity(scheduleId)); 
    }
  };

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

  const handleExpandChange = (panel) => async (event) => {
    if(expanded == panel){
      setExpanded('');
    } else {
      setExpanded(panel);
    }
  };

  return (
    <ArgonBox
      component="li"
      display="flex"
      justifyContent="space-between"
      alignItems="flex-start"
      borderRadius="lg"
      p={3}
      mb={false ? 0 : 1}
      mt={2}
      sx={({ palette: { grey, background } }) => ({
        backgroundColor: darkMode ? background.default : grey[100],
      })}
    >
      <ArgonBox width="100%" display="flex" flexDirection="column">
        <ArgonBox
          display="flex"
          justifyContent="space-between"
          alignItems={{ xs: "flex-start", sm: "center" }}
          flexDirection={{ xs: "column", sm: "row" }}
          mb={1}
        >
          <ArgonTypography variant="button" fontWeight="medium" textTransform="capitalize">
            {title}
          </ArgonTypography>

          <ArgonBox
            display="flex"
            alignItems="center"
            mt={{ xs: 2, sm: 0 }}
            ml={{ xs: -1.5, sm: 0 }}
          >
            <ArgonBox mr={1}>
              <ArgonButton variant="text" color="primary"> 
               <Switch checked={rememberMe} onChange={() => handleSetCalendar(plan)} />&nbsp;Google
              </ArgonButton>
            </ArgonBox>

            <ArgonButton variant="text" color="warning">
            <Icon>notifications</Icon>
            </ArgonButton>
          </ArgonBox>
        </ArgonBox>

        <ArgonBox mb={1} lineHeight={0}>
          <ArgonTypography variant="caption" color="text">
            Destination:&nbsp;&nbsp;&nbsp;
            <ArgonTypography variant="caption" fontWeight="medium" textTransform="capitalize">
              {destination}
            </ArgonTypography>
          </ArgonTypography>
        </ArgonBox>

        <ArgonBox mb={1} lineHeight={0}>
          <ArgonTypography variant="caption" color="text">
            Plan Date:&nbsp;&nbsp;&nbsp;
            <ArgonTypography variant="caption" fontWeight="medium">
              {monthYear(new Date(plan))}
            </ArgonTypography>
          </ArgonTypography>
        </ArgonBox>

        <ArgonTypography variant="caption" color="text">
          Status:&nbsp;&nbsp;&nbsp;
          <ArgonTypography variant="caption" fontWeight="medium">
            {status}
          </ArgonTypography>
        </ArgonTypography>

        <ArgonBox onClick={handleExpandChange(scheduleId)} textAlign="center" color="white" py={0.5} lineHeight={0}>
            <ExpandMore
              expand={expanded === scheduleId}
              aria-expanded={expanded}
              aria-label="show more"
            >
                <Icon sx={{ fontWeight: "bold" }} color="inherit" fontSize="default">keyboard_arrow_down</Icon>
            </ExpandMore>
        </ArgonBox>
        <Collapse in={expanded === scheduleId} timeout="auto" unmountOnExit>
          <Grid container spacing={3}>
            <Grid item xs={12} md={6}>
               <Card sx={{ minWidth: 200 }}>
                <CardHeader
                    avatar={
                      <Avatar sx={{ bgcolor: blue[500] }} aria-label="Additional">
                        <PlaylistAddCircle />
                      </Avatar>
                    }
                    title="Additional"
                  />
                  <CardActions>
                    <Button size="small" component={Link} to={`/assignment/additional/${scheduleId}`}>Learn More</Button>
                  </CardActions>
               </Card>
            </Grid>
            <Grid item xs={12} md={6}>
               <Card sx={{ minWidth: 200 }}>
                <CardHeader
                    avatar={
                      <Avatar sx={{ bgcolor: blue[500] }} aria-label="Assignment">
                        <Assignment />
                      </Avatar>
                    }
                    title="Assignment"
                  />
                  <CardActions>
                  {condition ? (
                    <Button size="small" component={Link} to={`/assignment/preview/${scheduleId}/${UserService.getUsername().email}`}>
                      Learn More
                    </Button>
                  ) : (
                    <Button size="small" component={Link} to={`#`}>
                      Waiting Approval 
                    </Button>
                  )}

                    {/* <Button size="small" component={Link} to={`/assignment/preview/${scheduleId}/${UserService.getUsername().email}`} >Learn More</Button> */}
                  </CardActions>
               </Card>
            </Grid>
            <Grid item xs={12} md={6}>
               <Card sx={{ minWidth: 200 }}>
                <CardHeader
                    avatar={
                      <Avatar sx={{ bgcolor: blue[500] }} aria-label="Detail Activity">
                        <FileCopy />
                      </Avatar>
                    }
                    title="Detail Activity"
                  />
                  <CardActions>
                    <Button size="small" component={Link} to={`/assignment/activity/${scheduleId}`}>Learn More</Button>
                  </CardActions>
               </Card>
            </Grid>
            <Grid item xs={12} md={6}>
               <Card sx={{ minWidth: 200 }}>
                <CardHeader
                    avatar={
                      <Avatar sx={{ bgcolor: blue[500] }} aria-label="Media Files">
                        <AttachFile />
                      </Avatar>
                    }
                    title="Media Files"
                  />
                  <CardActions>
                    <Button size="small"component={Link} to={`/assignment/files/${scheduleId}`}>Learn More</Button>
                  </CardActions>
               </Card>
            </Grid>
          </Grid>
        </Collapse>
      </ArgonBox>
    </ArgonBox>
  )
}

List.propTypes = {
    title: PropTypes.string.isRequired,
    destination: PropTypes.string.isRequired,
    plan: PropTypes.string.isRequired,
    status: PropTypes.string.isRequired,
    scheduleId: PropTypes.string.isRequired,
    google: PropTypes.string
};


export default List;