import React, { useEffect, useState } from 'react';
import { useSelector, useDispatch } from 'react-redux';
import PropTypes from 'prop-types';

// MUI components
import ArgonTypography from "components/ArgonTypography";
import Divider from '@mui/material/Divider';
import Grid from '@mui/material/Grid';
import TextField from '@mui/material/TextField';
import FormControlLabel from '@mui/material/FormControlLabel';
import Autocomplete from '@mui/material/Autocomplete';
import Checkbox from '@mui/material/Checkbox';
import IconButton from '@mui/material/IconButton';

// Icons
import BallotTwoToneIcon from '@mui/icons-material/BallotTwoTone';

// Accordion
import Accordion from '@mui/material/Accordion';
import AccordionDetails from '@mui/material/AccordionDetails';
import AccordionSummary from '@mui/material/AccordionSummary';
import ExpandMoreIcon from '@mui/icons-material/ExpandMore';
import AccordionActions from '@mui/material/AccordionActions';

import ArgonButton from "components/ArgonButton";

import Alert from '@mui/material/Alert';
import Collapse from '@mui/material/Collapse';
import CloseIcon from '@mui/icons-material/Close';
import Snackbar from '@mui/material/Snackbar';

// Data
import { asyncAddAdditional, asyncUpdateAdditional } from 'redux/additional/action';

function Additional({ plan, data }) {
   const dispatch = useDispatch();
   const [expanded, setExpanded] = React.useState(false);
   const {
    category = [{title: 'SPPD'},{title: 'Transport'},{title: 'Accommodation'}],
   } = useSelector((states) => states);
   const [idAdditional, setIdAdditional] = React.useState('');
   const [categoryOpt, setCategoryOpt] = React.useState(category['']);
   const [title, setTitle] = useState('');
   const [description, setDescription] = useState('');
   const [cost, setCost] = useState('');
   const [participant, setParticipant] = useState(false);
   const [open, setOpen] = React.useState(false);

   const handleChange = (panel) => (event, isExpanded) => {
     setExpanded(isExpanded ? panel : false);
   };

   useEffect(() => {
    if(data.id){
      setIdAdditional(data.id);
    } else {
      setIdAdditional('');
    }  
  },[data.id]);

  //  useEffect(() => {
  //   if(data.category){
  //     setCategoryOpt(category['SPPD']);
  //   }  else {
  //     setCategoryOpt(category['']); 
  //   } 
  // },[data.category]);
    
   const handleChangeParticipant = (event) => {
    setParticipant(event.target.checked);
   };

   useEffect(() => {
    if(data.participant){
      setParticipant(data.participant);
    } else {
      setTitle('');
    }  
  },[data.participant]);

   function handleTitleChange({ target }) {
      setTitle(target.value);
   }

   useEffect(() => {
    if(data.title){
      setTitle(data.title);
    } else {
      setTitle('');
    }  
  },[data.title]);

  function handleDescriptionChange({ target }) {
      setDescription(target.value);
  }
  useEffect(() => {
    if(data.description){
      setDescription(data.description);
    } else {
      setDescription('');
    }  
  },[data.description]);

   function handleCostChange({ target }) {
    setCost(target.value);
   }

   useEffect(() => {
    if(data.cost){
      setCost(data.cost);
    } else {
      setCost('');
    }  
  },[data.cost]);

  function clickSaveAdditional() {
    const categoryJson = JSON.stringify(categoryOpt)
    if(idAdditional == ''){     
      dispatch(asyncAddAdditional({ plan, categoryJson, title, description, cost, participant }));
      setOpen(true);
    } else {
      dispatch(asyncUpdateAdditional({ idAdditional, plan, categoryJson, title, description, cost, participant }));
    }
  }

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

   return (
      <React.Fragment>
        <Accordion expanded={expanded === 'panel1'} onChange={handleChange('panel1')}>
            <AccordionSummary
              expandIcon={<ExpandMoreIcon />}
              aria-controls="panel1c-content"
              id="panel1c-header"
            >
              <BallotTwoToneIcon sx={{ width: '40%'}} color="primary" style={{ fontSize: 80 }}/>
              <ArgonTypography sx={{ color: 'text.secondary' }}>Additional Options</ArgonTypography>
            </AccordionSummary>
            <Divider />
            <AccordionDetails >
              <form noValidate>
                  <Grid container spacing={2}>
                    <Grid item xs={12}>
                      <Autocomplete
                          multiple
                          id="tags-standard"
                          options={category}
                          getOptionLabel={(option) => option.title}
                          value={categoryOpt}
                          onChange={(event, newValue) => {
                            setCategoryOpt(newValue);
                          }}
                          renderInput={(params) => (
                            <TextField
                              {...params}
                              variant="standard"
                              label="Category"
                              placeholder="Selection can be more than one"
                            />
                          )}
                      />
                    </Grid>
                    <Grid item xs={12}>
                      <TextField
                        required
                        id="title"
                        name="title"
                        value={title}
                        onChange={handleTitleChange}
                        label="Title"
                        fullWidth
                        autoComplete="title-name"
                        variant="standard"
                      />
                    </Grid>
                    <Grid item xs={12}>
                      <TextField
                        id="description"
                        name="description"
                        label="Description"
                        value={description}
                        onChange={handleDescriptionChange}
                        fullWidth
                        autoComplete="description-name"
                        variant="standard"
                      />
                    </Grid>
                    <Grid item xs={12}>
                      <TextField
                        id="cost"
                        name="cost"
                        label="Cost"
                        value={cost}
                        onChange={handleCostChange}
                        fullWidth
                        autoComplete="cost-name"
                        variant="standard"
                      />
                    </Grid>
                    <Grid item xs={12}>
                        <FormControlLabel
                          control={<Checkbox checked={participant} onChange={handleChangeParticipant} name="participant" color="primary" />}
                          label="Allow participants to input cost details."
                        />
                    </Grid>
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
                        Success set additional
                      </Alert>
                    </Collapse>
                  </CustomSnackbar>
            </AccordionDetails>
            <Divider />
            <AccordionActions>
              <ArgonButton size="small" color="primary" onClick={clickSaveAdditional}>
                Save
              </ArgonButton>
              
            </AccordionActions>
          </Accordion>
      </React.Fragment>
   )
}

Additional.propTypes = {
  plan: PropTypes.string,
  data: PropTypes.array
};

export default Additional;