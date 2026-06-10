import React, { useEffect, useState } from 'react';
import { useSelector, useDispatch } from 'react-redux';
import PropTypes from 'prop-types';
import {Link} from 'react-router-dom';
// @mui material components
import Card from "@mui/material/Card";
import Button from '@mui/material/Button';
import AddIcon from '@mui/icons-material/Add';
import Menu from '@mui/material/Menu';
import MenuItem from '@mui/material/MenuItem';
import { styled, alpha } from '@mui/material/styles';
import KeyboardArrowDownIcon from '@mui/icons-material/KeyboardArrowDown';
import Grid from "@mui/material/Grid";
// Argon Dashboard 2 MUI components
import ArgonBox from "components/ArgonBox";
import ArgonTypography from "components/ArgonTypography";

// Argon Dashboard 2 MUI examples
import DashboardLayout from "examples/LayoutContainers/DashboardLayout";
import DashboardNavbar from "examples/Navbars/DashboardNavbar";
import Table from "examples/Tables/Grid";

// Data
import authorsTableData from "layouts/users/data/authorsTableData";
import { asyncPopulateUserByGroup } from 'redux/user/action';

function Users() {
  const { columns } = authorsTableData;

  const StyledMenu = styled((props) => (
    <Menu
      elevation={0}
      anchorOrigin={{
        vertical: 'bottom',
        horizontal: 'right',
      }}
      transformOrigin={{
        vertical: 'top',
        horizontal: 'right',
      }}
      {...props}
    />
  ))(({ theme }) => ({
    '& .MuiPaper-root': {
      borderRadius: 6,
      marginTop: theme.spacing(1),
      minWidth: 180,
      color:
        theme.palette.mode === 'light' ? 'rgb(55, 65, 81)' : theme.palette.grey[300],
      boxShadow:
        'rgb(255, 255, 255) 0px 0px 0px 0px, rgba(0, 0, 0, 0.05) 0px 0px 0px 1px, rgba(0, 0, 0, 0.1) 0px 10px 15px -3px, rgba(0, 0, 0, 0.05) 0px 4px 6px -2px',
      '& .MuiMenu-list': {
        padding: '4px 0',
      },
      '& .MuiMenuItem-root': {
        '& .MuiSvgIcon-root': {
          fontSize: 18,
          color: theme.palette.text.secondary,
          marginRight: theme.spacing(1.5),
        },
        '&:active': {
          backgroundColor: alpha(
            theme.palette.primary.main,
            theme.palette.action.selectedOpacity,
          ),
        },
      },
    },
  }));

  const [anchorEl, setAnchorEl] = React.useState(null);
  const open = Boolean(anchorEl);
  const handleClick = (event) => {
    setAnchorEl(event.currentTarget);
  };
  const handleClose = () => {
    setAnchorEl(null);
  };

  const dispatch = useDispatch();
  const {
    users = []
  } = useSelector((states) => states);

  useEffect(() => {
      dispatch(asyncPopulateUserByGroup());
  }, [dispatch]);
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
                      <ArgonTypography variant="h6">Users</ArgonTypography>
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
                        endIcon={<KeyboardArrowDownIcon />}
                      >
                        <ArgonTypography variant="button" color="white" fontWeight="regular" >
                          Create
                        </ArgonTypography>
                      </Button>
                      <StyledMenu
                        id="demo-customized-menu"
                        MenuListProps={{
                          'aria-labelledby': 'demo-customized-button',
                        }}
                        anchorEl={anchorEl}
                        open={open}
                        onClose={handleClose}
                      >
                        <MenuItem component={Link} to="/user/add/new" disableRipple>
                          <AddIcon />
                          New
                        </MenuItem>
                        {/* <MenuItem component={Link} to="/user/settle" disableRipple>
                          <AddIcon />
                          Settle
                        </MenuItem> */}
                      </StyledMenu>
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
                  <Table column={columns} row={users} />
                </ArgonBox>
              </Card>
            </ArgonBox>
          </Grid>
          <Grid item xs={12} md={2}>

          </Grid>
        </Grid>       
      </ArgonBox>
    </DashboardLayout>
  );
}

export default Users;