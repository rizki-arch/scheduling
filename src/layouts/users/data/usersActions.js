import React from 'react';
import { useDispatch } from 'react-redux';
import { Box, Fab } from '@mui/material';
import { Wysiwyg } from '@mui/icons-material';
import {Link} from 'react-router-dom';

import { Mode, DeleteOutline } from '@mui/icons-material';
// Modal
import Dialog from '@mui/material/Dialog';
import DialogActions from '@mui/material/DialogActions';
import DialogContent from '@mui/material/DialogContent';
import DialogContentText from '@mui/material/DialogContentText';
import DialogTitle from '@mui/material/DialogTitle';
import useMediaQuery from '@mui/material/useMediaQuery';
import { useTheme } from '@mui/material/styles';
import Button from '@mui/material/Button';

import { asyncDeleteUser } from 'redux/user/action';
import { asyncPopulateUserByGroup } from 'redux/user/action';

const UsersActions = ({ params }) => {
  const dispatch = useDispatch();
  const [open, setOpen] = React.useState(false);
  const [id, setId] = React.useState('');

function handleClickOpen (param) {
  setOpen(true);
  setId(param);
};

const handleClose = () => {
  setOpen(false);
};

const handleDelete = async() => {
  await dispatch(asyncDeleteUser(id));
  await asyncPopulateUserByGroup();
  setOpen(false);
  location.reload();
};

  return (
    <Box
      sx={{
        m: 1,
        position: 'relative',
      }}
    >
      <Fab
          color="primary"
          sx={{
            width: 40,
            height: 40,
            m: 1
          }}
          
          component={Link}
          to={`/user/${params.row.id}`}
        >
          <Wysiwyg />
      </Fab>
      <Fab
            color="warning"
            sx={{
              width: 40,
              height: 40,
              m: 1
            }}

            component={Link}
            to={`/user/add/${params.row.id}`}
          >
            <Mode />
      </Fab>
      <Fab
            color="error"
            sx={{
              width: 40,
              height: 40,
              m: 1
            }}
            onClick={() => handleClickOpen(`${params.row.id}`)}
          >
              <DeleteOutline />
      </Fab>
      <Dialog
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
    </Box>
  );
};

export default UsersActions;