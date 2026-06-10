import React, { useEffect, useState } from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { useNavigate, useParams, Link } from 'react-router-dom';
import PropTypes from 'prop-types';
import { Box, Fab } from '@mui/material';
import { Mode, DeleteOutline } from '@mui/icons-material';
import Typography from '@mui/material/Typography';
import BottomNavigation from '@mui/material/BottomNavigation';
import BottomNavigationAction from '@mui/material/BottomNavigationAction';
import { Approval, Share } from '@mui/icons-material';
// MUI
import DashboardLayout from "examples/LayoutContainers/DashboardLayout";
import DashboardNavbar from "examples/Navbars/DashboardNavbar";
import ArgonBox from "components/ArgonBox";
import ArgonTypography from "components/ArgonTypography";
import ArgonBadge from "components/ArgonBadge";
import Card from "@mui/material/Card";
import Button from '@mui/material/Button';
import Table from "examples/Tables/Table";
import Grid from "@mui/material/Grid";
import authorsTableData from "layouts/approvals/data/authorsTableData";

// Modal
import Dialog from '@mui/material/Dialog';
import DialogActions from '@mui/material/DialogActions';
import DialogContent from '@mui/material/DialogContent';
import DialogContentText from '@mui/material/DialogContentText';
import DialogTitle from '@mui/material/DialogTitle';
import useMediaQuery from '@mui/material/useMediaQuery';
import { useTheme } from '@mui/material/styles';

import { asyncPopulateHierarchy } from 'redux/hierarchy/action';
import { asyncPopulateShare } from 'redux/share/action';
import { asyncDeletePreload } from 'redux/preload/action';

function TabPanel(props) {
  const { children, value, index, ...other } = props;

  return (
    <div
      role="tabpanel"
      hidden={value !== index}
      id={`vertical-tabpanel-${index}`}
      aria-labelledby={`vertical-tab-${index}`}
      {...other}
    >
      {value === index && (
        <Box sx={{ p: 3, width: '100%' }}>
          <Typography>{children}</Typography>
        </Box>
      )}
    </div>
  );
}

TabPanel.propTypes = {
  children: PropTypes.node,
  index: PropTypes.number.isRequired,
  value: PropTypes.number.isRequired,
};

function a11yProps(index) {
  return {
    id: `vertical-tab-${index}`,
    'aria-controls': `vertical-tabpanel-${index}`,
  };
}

function Settings() {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const { columns } = authorsTableData;
  const [value, setValue] = React.useState(0);
  const [action, setAction] = React.useState('/setting/approvals/');
  const [deleted, setDelete] = React.useState('/deleted/approvals/');
  
  const {
    hierarchy = [],
    set_share = [],
  } = useSelector((states) => states);

  useEffect(() => {
    dispatch(asyncPopulateHierarchy('LABORATORY'));
    dispatch(asyncPopulateShare());
  }, [dispatch]);

  const [rowData, setRowData] = React.useState(hierarchy);

  const handleChange = (event, newValue) => {
    setValue(newValue);
    if(newValue){
      setAction('/setting/share/')
      setRowData(set_share)
      setDelete('/share/')
    } else {
      setAction('/setting/approvals/')
      setRowData(hierarchy)
      setDelete('/approvals/')
    }
  };

  const handleClick = (event) => {
    navigate(`${action}new`)
  };

  function Function({ job }) {
    return (
      <ArgonBox display="flex" flexDirection="column">
        <ArgonTypography variant="caption" fontWeight="medium" color="text">
          {job}
        </ArgonTypography>
      </ArgonBox>
    );
  }

  const theme = useTheme();
  const fullScreen = useMediaQuery(theme.breakpoints.down('md'));
  const [open, setOpen] = React.useState(false);

  const [isAgree, setIsAgree] = React.useState('');
  function handleClickOpen (param) {
     setOpen(true);
     setIsAgree(param);
  };

  const handleClose = () => {
    setOpen(false);
    setIsAgree('')
  };

  const handleDelete = async() => {
    await dispatch(asyncDeletePreload(isAgree));
    setOpen(false);
    location.reload();
  };

  function listUser() {
    let listPush = []
    rowData.map((row) => {
      let list = {
        name: <Function job={row.name} />,
        email: <Function job={row.email} />,
        status: (
          <ArgonBadge variant="gradient" badgeContent={row.status? 'Active': 'Non Active'} color="success" size="xs" container />
        ),
        action: (
          <><Fab
            color="warning"
            sx={{
              width: 40,
              height: 40,
              m: 1
            }}

            component={Link}
            to={`${action}${row.id}`}
          >
            <Mode />
          </Fab><Fab
            color="error"
            sx={{
              width: 40,
              height: 40,
              m: 1
            }}
            onClick={() => handleClickOpen(`${deleted}${row.id}`)}
          >
              <DeleteOutline />
            </Fab>
            </>
        )
      }
      listPush.push(list)   
    })
    return listPush
  }

  return (
    <DashboardLayout>
      <DashboardNavbar />
      <ArgonBox position="relative" mb={3}>
        <Grid container spacing={3}>
          <Grid item xs={12} md={2}>

          </Grid>
          <Grid item xs={12} md={8}>
            <ArgonBox mb={3}>
              <Card>
                <ArgonBox display="flex" justifyContent="space-between" alignItems="center" pt={3} px={2} mb={3}>
                    <ArgonBox color="text" lineHeight={0}>
                      <ArgonTypography variant="h6">Settings</ArgonTypography>
                    </ArgonBox>
                    <ArgonBox display="flex" alignItems="flex-start"> 
                      <Button
                        id="demo-customized-button"
                        aria-controls={open ? 'demo-customized-menu' : undefined}
                        aria-haspopup="true"
                        aria-expanded={open ? 'true' : undefined}
                        variant="contained"
                        disableElevation
                        onClick={handleClick}
                        size="medium"
                      >
                        <ArgonTypography variant="button" color="white" fontWeight="regular" >
                         Create
                        </ArgonTypography>
                      </Button>
                    </ArgonBox>
                </ArgonBox>
                <ArgonBox
                  sx={{
                    "& .MuiTableRow-root:not(:last-child)": {
                      "& td": {
                        borderBottom: ({ borders: { borderWidth, borderColor } }) =>
                          `${borderWidth[1]} solid ${borderColor}`,
                      },
                    },
                  }}
                >                  
                <BottomNavigation
                  showLabels
                  value={value}
                  onChange={handleChange}
                >
                  <BottomNavigationAction label="Approvals" icon={<Approval />} />
                  <BottomNavigationAction label="Shared" icon={<Share />} />
                </BottomNavigation>

                <Table columns={columns} rows={listUser()} />
                </ArgonBox>
              </Card>
            </ArgonBox>
            <Dialog
              fullScreen={fullScreen}
              open={open}
              onClose={handleClose}
              aria-labelledby="responsive-dialog-title"
            >
              <DialogTitle id="responsive-dialog-title">
                {"Are you sure you want to delete this record?"}
              </DialogTitle>
              <DialogContent>
              </DialogContent>
              <DialogActions>
                <Button onClick={handleClose}>
                  Disagree
                </Button>
                <Button autoFocus onClick={handleDelete} >
                  Agree
                </Button>
              </DialogActions>
            </Dialog>
          </Grid>
          <Grid item xs={12} md={2}>

          </Grid>
        </Grid>
      </ArgonBox>
    </DashboardLayout>
  );
}

export default Settings;
