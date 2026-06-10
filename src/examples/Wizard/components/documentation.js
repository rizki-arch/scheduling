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

// Icons
import BallotTwoToneIcon from '@mui/icons-material/BallotTwoTone';
import IconButton from '@mui/material/IconButton';

// Accordion
import Accordion from '@mui/material/Accordion';
import AccordionDetails from '@mui/material/AccordionDetails';
import AccordionSummary from '@mui/material/AccordionSummary';
import ExpandMoreIcon from '@mui/icons-material/ExpandMore';
import AccordionActions from '@mui/material/AccordionActions';

// tree
import { styled } from '@mui/material/styles';
import Box from '@mui/material/Box';
import TreeView from '@mui/lab/TreeView';
import TreeItem, { treeItemClasses } from '@mui/lab/TreeItem';
import Typography from '@mui/material/Typography';
import SupervisorAccountIcon from '@mui/icons-material/SupervisorAccount';
import LocalOfferIcon from '@mui/icons-material/LocalOffer';
import ArrowDropDownIcon from '@mui/icons-material/ArrowDropDown';
import ArrowRightIcon from '@mui/icons-material/ArrowRight';

// alert
import Alert from '@mui/material/Alert';
import Collapse from '@mui/material/Collapse';
import CloseIcon from '@mui/icons-material/Close';
import Snackbar from '@mui/material/Snackbar';

// Data
import { asyncPopulateHierarchy } from 'redux/hierarchy/action';
import { asyncGetDocumentation, asyncAddDocumentation, asyncUpdateDocumentation, asyncSetApproval } from 'redux/documentation/action'
 
function Documentation({ plan }) {
  const dispatch = useDispatch();
  const scheduleId = useSelector((state) => state?.schedulingID?.value); 
  const {
      hierarchy = [],
      documentation = {},
  } = useSelector((states) => states);
  
    const [fileId, setFileId] = React.useState('1');
    const [fileNumber, setFileNumber] = React.useState('1');
    const [open, setOpen] = React.useState(false);
 
  useEffect(() => {
    dispatch(asyncPopulateHierarchy('LABORATORY'));
    if(scheduleId == 'new'){
      console.log('add new')
    } else {
      dispatch(asyncGetDocumentation(scheduleId));
    }
  }, [dispatch]);


   const StyledTreeItemRoot = styled(TreeItem)(({ theme }) => ({
    // color: theme.palette.text.secondary,
    // [`& .${treeItemClasses.content}`]: {
    //   color: theme.palette.text.secondary,
    //   borderTopRightRadius: theme.spacing(2),
    //   borderBottomRightRadius: theme.spacing(2),
    //   paddingRight: theme.spacing(1),
    //   fontWeight: theme.typography.fontWeightMedium,
    //   '&.Mui-expanded': {
    //     fontWeight: theme.typography.fontWeightRegular,
    //   },
    //   '&:hover': {
    //     backgroundColor: theme.palette.action.hover,
    //   },
    //   '&.Mui-focused, &.Mui-selected, &.Mui-selected.Mui-focused': {
    //     backgroundColor: `var(--tree-view-bg-color, ${theme.palette.action.selected})`,
    //     color: 'var(--tree-view-color)',
    //   },
    //   [`& .${treeItemClasses.label}`]: {
    //     fontWeight: 'inherit',
    //     color: 'inherit',
    //   },
    // },
    // [`& .${treeItemClasses.group}`]: {
    //   marginLeft: 0,
    //   [`& .${treeItemClasses.content}`]: {
    //     paddingLeft: theme.spacing(2),
    //   },
    // },
  }));
  
  function StyledTreeItem(props) {
    const {
      bgColor,
      color,
      labelIcon: LabelIcon,
      labelInfo,
      labelText,
      ...other
    } = props;
  
    return (
      <StyledTreeItemRoot
        label={
          <Box sx={{ display: 'flex', alignItems: 'center', p: 0.5, pr: 0 }}>
            <Box component={LabelIcon} color="inherit" sx={{ mr: 1 }} />
            <Typography variant="body2" sx={{ fontWeight: 'inherit', flexGrow: 1 }}>
              {labelText}
            </Typography>
            <Typography variant="caption" color="inherit">
              {labelInfo}
            </Typography>
          </Box>
        }
        style={{
          '--tree-view-color': color,
          '--tree-view-bg-color': bgColor,
        }}
        {...other}
      />
    );
  }
  
  StyledTreeItem.propTypes = {
    bgColor: PropTypes.string,
    color: PropTypes.string,
    labelIcon: PropTypes.elementType.isRequired,
    labelInfo: PropTypes.string,
    labelText: PropTypes.string.isRequired,
  };

  function actionSaveDocumentation() {
    if(scheduleId == 'new'){
 //     dispatch(asyncAddDocumentation({ plan, idProductService, idActivity, fileId, fileNumber }));
      const arr = []
        hierarchy.map((row) => {
          let data = {
            id_schedule: plan,
            email: row.email
          }
          arr.push(data)
        })
      dispatch(asyncSetApproval(arr)); 
      setOpen(true);
    } else {
//      dispatch(asyncUpdateDocumentation({ plan, idProductService, idActivity, fileId, fileNumber }));
      const arr = []
          hierarchy.map((row) => {
            let data = {
              id_schedule: plan,
              email: row.email
            }
            arr.push(data)
          })
        dispatch(asyncSetApproval(arr)); 
      setOpen(true);
    }     
  }

  const onCloseClickHandler = (event) => {
    setOpen(false);
  }

  const CustomSnackbar = (props) => (
    <Snackbar
        autoHideDuration={2000}
        open={open}
        onClose={onCloseClickHandler}
        anchorOrigin={{ horizontal: 'center', vertical: 'top' }}
        children={props.children}
    >
    </Snackbar>
  )
   
    return (
      <React.Fragment>
        <Accordion>
          <AccordionSummary
            expandIcon={<ExpandMoreIcon />}
            aria-controls="panel1c-content"
            id="panel1c-header"
          >
            <BallotTwoToneIcon sx={{ width: '40%'}} color="primary" style={{ fontSize: 80 }}/>
            <ArgonTypography sx={{ color: 'text.secondary' }}>Approval</ArgonTypography>
          </AccordionSummary>
          <Divider />
          <AccordionDetails>
            <form noValidate>
                <Grid container spacing={2}>
                  <Grid item xs={12}>
                  <TreeView
                    aria-label="gmail"
                    defaultExpanded={['3']}
                    defaultCollapseIcon={<ArrowDropDownIcon />}
                    defaultExpandIcon={<ArrowRightIcon />}
                    defaultEndIcon={<div style={{ width: 24 }} />}
                    sx={{ flexGrow: 1, maxWidth: 400, overflowY: 'auto' }}
                  >
                    <StyledTreeItem nodeId="3" labelText="Users Approval" labelIcon={SupervisorAccountIcon}>
                      {hierarchy.map(row => (                                       
                        <StyledTreeItem
                          nodeId="5"
                          labelText={row.name}
                          labelIcon={LocalOfferIcon}
                          color="#1a73e8"
                          bgColor="#e8f0fe"
                        />
                      ))}
                    </StyledTreeItem>
                  </TreeView>
                    <Divider variant="inset"/>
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
                  Success set documentation
                </Alert>
              </Collapse>
            </CustomSnackbar>
          </AccordionDetails>
          <AccordionActions>
            <ArgonButton size="small" color="primary" onClick={actionSaveDocumentation}>
                Save
            </ArgonButton>
          </AccordionActions>
        </Accordion>
      </React.Fragment>
    )
}

Documentation.propTypes = {
  plan: PropTypes.string.isRequired
};

export default Documentation;