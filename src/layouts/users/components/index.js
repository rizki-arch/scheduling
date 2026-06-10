import React, { useEffect, useState } from "react";
import { useSelector, useDispatch } from 'react-redux';
import { useNavigate, useParams } from "react-router-dom";
// @mui material components
import Grid from "@mui/material/Grid";
import MenuItem from '@mui/material/MenuItem';
import Select from '@mui/material/Select';
import Card from "@mui/material/Card";
import TextField from '@mui/material/TextField';
import CssBaseline from '@mui/material/CssBaseline';
import Switch from "@mui/material/Switch";
// Dashboard MUI components
import ArgonBox from "components/ArgonBox";
import ArgonButton from "components/ArgonButton";
// page components
import Layout from "./layout";

// Data
import { asyncAddUser, asyncUpdateUser, asyncGetUser } from 'redux/user/action';
import { asyncGetLevel } from 'redux/groupsLevel/action'
import { NoLuggageOutlined } from "@mui/icons-material";

function AddUser() {
    const dispatch = useDispatch();
    const navigate = useNavigate();
    let {id} = useParams();
    const [name, setName] = useState('');
    const [email, setEmail] = useState('');
    const [profession, setProfession] = useState('');
    const [position, setPosition] = useState(true);
    const [group, setGroup] = useState({id: null, groups_id: ''});
    const [labels, setlabel] = useState('Internal');

    const {
      level = []
    } = useSelector((states) => states);

    useEffect(() => {
      if(id != 'new'){
        dispatch(asyncGetUser({id}))
        .then((responseData) => {
          setName(responseData.name)
          setEmail(responseData.email)
          setProfession(responseData.profession)
          setPosition(responseData.status)
          setGroup({id: responseData.groups_level_id, groups_id: responseData.id_group})
        })
        .catch((error) => {
          console.log('Error in dispatching asyncProcessGetData:', error.message);
        });
      } else {
        console.log('add new')
      }

      dispatch(asyncGetLevel());
    }, [dispatch]);

    useEffect(() => {
      if(group.id != null){
        const filteredData = level.filter(item => item.id === group.id);
        setGroup(filteredData[0])
      }
    }, [group]);
  
    function handleNameChange({ target }) {
        if (target.value.length <= 150) {
            setName(target.value);
        }
    }
  
    function handleEmailChange({ target }) {
        setEmail(target.value);
    }

    function handleProfessionChange({ target }) {
      if (target.value.length <= 150) {
          setProfession(target.value);
      }
    }

    const handleChangeGroup = (event) => {
      setGroup(event.target.value);
    }

    const handleSetPosition = () => {    
      if(position){
          setlabel('External')
      }else{
          setlabel('Internal')
      }    
      setPosition(!position);
    }

    function clickSaveUser() {
      if(id === 'new'){
        dispatch(asyncAddUser({ name, email, profession, position, group }));
        navigate('/users')
      } else {
        dispatch(asyncUpdateUser({ id, name, email, profession, position, group }));
        navigate('/users')
      }
    }

    function clickCancleUser() {
        setName('');
        setEmail('');
        setPosition(false);
        setGroup('');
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
                          <TextField
                              required
                              id="standard-basic"
                              name="name"
                              label="Name"
                              value={name}
                              onChange={handleNameChange}
                              fullWidth
                              autoComplete="given-name"
                              variant="standard"
                          />
                        </Grid>

                        <Grid item xs={12} sm={12}>
                          <TextField
                              id="email"
                              name="email"
                              label="Email"
                              value={email}
                              onChange={handleEmailChange}
                              fullWidth
                              autoComplete="location-name"
                              variant="standard"
                          />
                        </Grid>

                        <Grid item xs={12} sm={12}>
                          <TextField
                              id="profession"
                              name="profession"
                              label="Profession"
                              value={profession}
                              onChange={handleProfessionChange}
                              fullWidth
                              autoComplete="rofession"
                              variant="standard"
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
                              { level.map(item => (
                                <MenuItem key={item.id} value={item}>{item.title}</MenuItem>
                                ))
                              }
                          </Select>
                        </Grid>
                        
                        <Grid item xs={12} sm={12}>
                          <Switch checked={position} onChange={handleSetPosition} />&nbsp;{labels}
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

export default AddUser;
