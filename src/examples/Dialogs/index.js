import React, { useEffect, useState } from 'react';
import PropTypes from "prop-types";
import Button from '@mui/material/Button';
import TextField from '@mui/material/TextField';
import Dialog from '@mui/material/Dialog';
import DialogActions from '@mui/material/DialogActions';
import DialogContent from '@mui/material/DialogContent';
import DialogContentText from '@mui/material/DialogContentText';
import DialogTitle from '@mui/material/DialogTitle';

function FormDialog({ status, desc, handleClose, handleSave }) {
  const [description, setDescription] = useState('');

  useEffect(() => {
    setDescription(desc)
  }, [desc]);

  function handleDescriptionChange({ target }) {
    setDescription(target.value);
  }

  const handleClickClose = () => {
    
    handleClose();
  };

  const clickUpdateCard = () => {
    handleSave(description);
    setDescription('');
    handleClose();
  };

  return (
    <div>
      <Dialog open={status} onClose={handleClickClose}>
        <DialogTitle>Description</DialogTitle>
        <DialogContent>
          <DialogContentText>
          Please declare your needs for detailed schedule information.
          </DialogContentText>
          <TextField
            autoFocus
            value={description}
            onChange={handleDescriptionChange}
            margin="dense"
            label="Description"
            fullWidth
            variant="standard"
          />
        </DialogContent>
        <DialogActions>
          <Button onClick={handleClickClose}>Cancel</Button>
          <Button onClick={clickUpdateCard}>Update</Button>
        </DialogActions>
      </Dialog>
    </div>
  );
}

FormDialog.propTypes = {
    status: PropTypes.bool,
    desc: PropTypes.string,
    handleClose: PropTypes.func.isRequired,
    handleSave: PropTypes.func.isRequired
  };
  
export default FormDialog;