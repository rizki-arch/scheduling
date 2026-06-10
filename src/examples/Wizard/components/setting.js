import React, { useEffect, useState } from 'react';
import { useSelector, useDispatch } from 'react-redux';
import PropTypes from 'prop-types';
import { useParams } from "react-router-dom";

// Dashboard MUI components
import ArgonTypography from "components/ArgonTypography";
import Divider from '@mui/material/Divider';
import Grid from '@mui/material/Grid';
import TextField from '@mui/material/TextField';
import Autocomplete from '@mui/material/Autocomplete';
import Button from '@mui/material/Button';
import ArgonButton from "components/ArgonButton";

import Alert from '@mui/material/Alert';
import Collapse from '@mui/material/Collapse';
import CloseIcon from '@mui/icons-material/Close';
import Snackbar from '@mui/material/Snackbar';
import IconButton from '@mui/material/IconButton';
import Link from '@mui/material/Link';
// List
import List from '@mui/material/List';
import ListItemButton from '@mui/material/ListItemButton';
import ListItemIcon from '@mui/material/ListItemIcon';
import ListItemText from '@mui/material/ListItemText';
import InboxIcon from '@mui/icons-material/MoveToInbox';

// Icons
import SettingsTwoToneIcon from '@mui/icons-material/SettingsTwoTone';
import DeleteForeverIcon from '@mui/icons-material/DeleteForever';
import AddIcon from '@mui/icons-material/Add';
import { red } from '@mui/material/colors';

import Chip from '@mui/material/Chip';
import Stack from '@mui/material/Stack';
import FaceIcon from '@mui/icons-material/Face';

// Accordion
import Accordion from '@mui/material/Accordion';
import AccordionDetails from '@mui/material/AccordionDetails';
import AccordionSummary from '@mui/material/AccordionSummary';
import ExpandMoreIcon from '@mui/icons-material/ExpandMore';
import AccordionActions from '@mui/material/AccordionActions';

// Data
import { asyncAddSetting, asyncGetSetting, asyncDeleteFile, asyncCreateSharingSchedule } from 'redux/setting/action';
import { asyncPopulateUserByGroup } from 'redux/user/action';
import { asyncGetScheduleSharing, asyncDeleteScheduleSharing } from 'redux/scheduleShare/action';

function Setting({ plan }) {
    const dispatch = useDispatch();
    const [open, setOpen] = React.useState(false);
    const [selectedFile, setSelectedFile] = useState('');
    const scheduleId = useSelector((state) => state?.schedulingID?.value); 

    const {
      users = [],
      setting = [],
      share = []
    } = useSelector((states) => states);

    const [user, setUser] = React.useState([])

  useEffect(() => {
    dispatch(asyncPopulateUserByGroup())
    dispatch(asyncGetSetting(plan))
    if(scheduleId == 'new'){
      console.log('add new')
    } else {
      dispatch(asyncGetScheduleSharing(scheduleId));
    }
  }, [dispatch])
  async function clickActionSetting() {
      var formData = new FormData()
      formData.append('file', selectedFile)
      formData.append('file_name', selectedFile.name)
      formData.append('location', 'setting')
      formData.append('id_schedule', plan)

      await dispatch(asyncAddSetting(formData));
      dispatch(asyncGetSetting(plan));
      setOpen(true);
    };

    function clickActionShare() {
      console.log(user)
      const arr = []
        user.map((row) => {
          let data = {
            id_schedule: plan,
            email: row.email,
          }
          arr.push(data)
        })
      dispatch(asyncCreateSharingSchedule(arr));
      setOpen(true);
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

    const onFileChange = event => {  
      setSelectedFile(event.target.files[0])
    }

    const fileData = () => {      
      if (selectedFile) {
          
        return (
          <div>
            <h2>File Details:</h2>
            <p>File Name: {selectedFile.name}</p>
            <p><ArgonButton size="small" color="primary" onClick={clickActionSetting}>Execute</ArgonButton></p>
          </div>
        );
      } else {
        return (
          <div>
            <br />
            <h4>Pressing the Upload file button</h4>
          </div>
        );
      }
    }

    async function handleDelete (id) {
      await dispatch(asyncDeleteScheduleSharing(id));
      dispatch(asyncGetScheduleSharing(scheduleId));
    };

    const handleDeleteFile =async value => {
      await dispatch(asyncDeleteFile(value));
      dispatch(asyncGetSetting(plan));
    }

    return (
      <React.Fragment>
        <Accordion>
          <AccordionSummary
            expandIcon={<ExpandMoreIcon />}
            aria-controls="panel1c-content"
            id="panel1c-header"
          >
            <SettingsTwoToneIcon sx={{ width: '40%'}} color="primary" style={{ fontSize: 80 }}/>
            <ArgonTypography sx={{ color: 'text.secondary' }}>Configuration</ArgonTypography>
          </AccordionSummary>
          <AccordionDetails>
            <form noValidate>
                <Grid container spacing={2}>
                  <Grid item xs={12}>
                     <Grid container spacing={1}>
                      <Grid item xs={12}>
                        <Autocomplete
                            multiple
                            id="tags-standard"
                            options={users}
                            getOptionLabel={(option) => option.name}
                            onChange={(event, newValue) => {
                              setUser(newValue);
                            }}
                            renderInput={(params) => (
                              <TextField
                                {...params}
                                variant="standard"
                                label="Participants"
                                placeholder="Typing the participant's name"
                              />
                            )}
                        />
                      </Grid>
                      <Grid item xs={12}>
                        <Stack spacing={1}>
                          {share.map(item => (
                            <ArgonTypography color="white"><Chip
                            label={item.name}
                            onDelete={() => handleDelete(item.id)}
                            icon={<FaceIcon />} /></ArgonTypography>                                   
                          ))
                        }
                        </Stack> 
                      </Grid>
                      <Grid item xs={12}>
                          <ArgonTypography variant="body2" gutterBottom>
                              By joining users in this input form you are declaring a shared schedule for updates and persistence.
                          </ArgonTypography>
                        </Grid>
                     </Grid>
                  </Grid>
                  {/* <Grid item xs={12}>
                    <Grid container spacing={1}>
                        <Grid item xs={12}>
                          <Button variant="contained" size="small" component="label">
                            <AddIcon /> Upload File 
                            <input hidden onChange={onFileChange} name="file" type="file" />
                          </Button>
                          {fileData()}
                        </Grid>
                    </Grid>
                    <Grid container spacing={1}>
                      <Grid item xs={12}>
                      <List
                        sx={{ width: '100%', maxWidth: 360, bgcolor: 'background.paper' }}
                        component="nav"
                        aria-labelledby="nested-list-subheader"
                      >
                        {setting.map(row => (                          
                            <ListItemButton>
                              <Link href={row.file_url} target='_blank'>
                                <ListItemIcon>
                                  <InboxIcon />
                                </ListItemIcon>
                                <ListItemText primary={row.file_name} />
                              </Link>
                              <ListItemIcon>
                                <IconButton aria-label="delete" onClick={() => handleDeleteFile(row.id)}>
                                    <DeleteForeverIcon sx={{ color: red[900] }}/>
                                </IconButton>
                              </ListItemIcon>
                            </ListItemButton>
                        ))}
                      </List>
                      </Grid>
                    </Grid>
                </Grid> */}
             </Grid>
            </form>
            <CustomSnackbar>
              <Collapse in={open}>
                <Alert
                  action={
                    <IconButton
                      aria-label="close"
                      color="inherit"
                      size="small"
                      onClick={() => {
                        setOpen(false);
                      }}
                    >
                      <CloseIcon fontSize="inherit" />
                    </IconButton>
                  }
                  sx={{ mb: 2 }}
                >
                  Success set Setting
                </Alert>
              </Collapse>
            </CustomSnackbar>
          </AccordionDetails>
          <Divider />
          <AccordionActions>
            <ArgonButton size="small" color="primary" onClick={clickActionShare}>
                Save
            </ArgonButton>
          </AccordionActions>
        </Accordion>
      </React.Fragment>
    )
}

Setting.propTypes = {
  plan: PropTypes.string.isRequired
};

export default Setting;