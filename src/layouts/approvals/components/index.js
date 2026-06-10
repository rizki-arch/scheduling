import React, { useEffect, useState } from "react";
import { useSelector, useDispatch } from 'react-redux';
import { useNavigate, useParams } from "react-router-dom";

// @mui material components
import Grid from "@mui/material/Grid";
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
import { asyncAddPreload, asyncUpdatePreload, asyncGetPreloadObjectById, asyncGetShareObjectById } from 'redux/preload/action';

function AddSettle() {
    const dispatch = useDispatch();
    const navigate = useNavigate();
    let {params, id} = useParams();
    const [name, setName] = useState('');
    const [email, setEmail] = useState('');
    const [labels, setlabel] = useState('Non Active');
    const [status, setStatus] = useState(false);

    const {
      isObject = {},
    } = useSelector((states) => states);

    useEffect(() => {
        if(id != 'new' && params == 'approvals'){
          dispatch(asyncGetPreloadObjectById(id));
        } else if(id != 'new' && params == 'share') {
          dispatch(asyncGetShareObjectById(id));
        } else {
          console.log('add new')
        }
    },[dispatch, id, params]);

    useEffect(() => {
        if(isObject.name && id != 'new'){
          setName(isObject.name);
        } else {
          setName('');
        }
    },[isObject.name]);

    useEffect(() => {
        if(isObject.email && id != 'new'){
          setEmail(isObject.email);
        } else {
          setEmail('');
        }
    },[isObject.email]);

    useEffect(() => {
        if(isObject.status && id != 'new'){
          setStatus(isObject.status);
        } else {
          setStatus('');
        }
    },[isObject.status]);
  
    function handleNameChange({ target }) {
        if (target.value.length <= 150) {
            setName(target.value);
        }
    }
  
    function handleEmailChange({ target }) {
        setEmail(target.value);
    }

    const handleSetStatus = () => {       
        if(status){
            setlabel('Non Active')
        }else{
            setlabel('Active')
        }    
        setStatus(!status);          
    }

    function clickSaveUser() {
        if(id === 'new'){
            dispatch(asyncAddPreload({ name, email, status, params }));
        } else {
            dispatch(asyncUpdatePreload({ id, name, email, status, params }));
        }
        navigate('/settings')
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
                            required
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
                            <Switch checked={status} onChange={handleSetStatus} />&nbsp;{labels}
                        </Grid>
                    </Grid>
                    <ArgonBox sx={{ display: 'flex', justifyContent: 'flex-end' }}>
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

export default AddSettle;
