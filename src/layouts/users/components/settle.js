import React, { useEffect, useState } from "react";
import { useSelector, useDispatch } from 'react-redux';
import { useNavigate } from "react-router-dom";
// @mui material components
import Grid from "@mui/material/Grid";
import MenuItem from '@mui/material/MenuItem';
import Select from '@mui/material/Select';
import Card from "@mui/material/Card";
import TextField from '@mui/material/TextField';
import CssBaseline from '@mui/material/CssBaseline';
import Autocomplete from '@mui/material/Autocomplete';

// Dashboard MUI components
import ArgonBox from "components/ArgonBox";
import ArgonButton from "components/ArgonButton";
// page components
import Layout from "./layout";

// Data
import { asyncAddUserBatch } from 'redux/user/action';
import { asyncPopulateEmployee } from 'redux/user/action';
import UserService from "utils/keycloak";

function Settle() {
    const dispatch = useDispatch();
    const navigate = useNavigate();
    const [group, setGroup] = React.useState('');

    const {
        users = []
    } = useSelector((states) => states);

    useEffect(() => {
        dispatch(asyncPopulateEmployee());
    }, [dispatch]);

    const [participant, setParticipant] = React.useState(users[0]);

    const handleChangeGroup = (event) => {
        setGroup(event.target.value);
    };

    function clickSaveUser() {
      const arr = []
      participant.map((row, index) => {
        let data = {
          name: row.employee_name,
          email: '',
          status: row.isInternal,
          group: group,
          id_employee: row.id_employee,
          created_id: UserService.getUsername().sub
        }
        arr.push(data)
      })
        dispatch(asyncAddUserBatch(arr));
        navigate('/users')
    }

    function clickCancleUser() {
      setParticipant(users[0])
      setGroup('')
      navigate('/users')
    }

  return (
    <Layout stickyNavbar>
      <ArgonBox mt={4}>
        <ArgonBox mb={3}>
          <Grid container spacing={3}>
            <Grid item xs={12} md={2}>

            </Grid>
            <Grid item xs={12} md={8}>
            <Card>
              <ArgonBox p={2}>
                <ArgonBox mb={2}>
                <React.Fragment>
                <CssBaseline />
                    <Grid container spacing={3}>
                        <Grid item xs={12} sm={12}>
                        <Autocomplete
                           multiple
                           id="tags-standard"
                           options={users}
                           getOptionLabel={(option) => option.employee_name}
                           value={participant}
                           onChange={(event, newValue) => {
                            setParticipant(newValue);
                          }}
                           renderInput={(params) => (
                             <TextField
                               {...params}
                               variant="standard"
                               label="User"
                               placeholder="Typing the users's name"
                             />
                           )}
                        />
                        </Grid>
                        <Grid item xs={12} sm={12}>
                        <Select
                            labelId="demo-simple-select-helper-label"
                            id="demo-simple-select-helper"
                            fullWidth
                            value={group}
                            displayEmpty
                            inputProps={{ 'aria-label': 'Without label' }}
                            onChange={handleChangeGroup}
                            >
                            <MenuItem value="" disabled>
                                Group
                            </MenuItem>
                            <MenuItem value='1'>Laboratory</MenuItem>
                            <MenuItem value='2'>Certification</MenuItem>
                            <MenuItem value='3'>Inspection</MenuItem>
                        </Select>
                        </Grid>
                    </Grid>
                    <ArgonBox sx={{ display: 'flex', justifyContent: 'flex-end' }}>
                        <ArgonButton 
                        sx={{ mt: 3, ml: 1 }}
                        onClick={clickCancleUser}
                        >
                        Cancel
                        </ArgonButton>
                        <ArgonButton
                            variant="contained"
                            color="primary"
                            sx={{ mt: 3, ml: 1 }}
                            onClick={clickSaveUser}
                        >
                            Save
                        </ArgonButton>
                        </ArgonBox>
                    </React.Fragment>
                </ArgonBox>
              </ArgonBox>
            </Card> 
            </Grid>
            <Grid item xs={12} md={2}>

            </Grid>
          </Grid>
        </ArgonBox>
      </ArgonBox>
    </Layout>
  );
}

export default Settle;
