import React, { useEffect, useState } from 'react';
import { useSelector, useDispatch } from 'react-redux';
import PropTypes from "prop-types";
import Button from '@mui/material/Button';
import Dialog from '@mui/material/Dialog';
import DialogActions from '@mui/material/DialogActions';
import DialogContent from '@mui/material/DialogContent';
import DialogTitle from '@mui/material/DialogTitle';

import Accordion from '@mui/material/Accordion';
import AccordionSummary from '@mui/material/AccordionSummary';
import AccordionDetails from '@mui/material/AccordionDetails';
import Typography from '@mui/material/Typography';
import ArrowDownwardIcon from '@mui/icons-material/ArrowDownward';

import ArgonBox from "components/ArgonBox";
import ArgonTypography from "components/ArgonTypography";

import Table from "examples/Tables/Table";
import CollapsibleTable from "examples/Tables/Collapsible"
import FilePresentIcon from '@mui/icons-material/FilePresent';

import {Link} from 'react-router-dom';
import { asyncReportSchedule } from 'redux/schedule/action';

function FormDialog({ status, desc, handleClose, handleSave, data }) {
  const dispatch = useDispatch();
  const [assignment, setAssignment] = useState([]);
  useEffect(() => {
    dispatch(asyncReportSchedule({id:handleSave}))
    .then((responseData) => {
      setAssignment(responseData)
    })
    .catch((error) => {
      console.log('Error in dispatching asyncProcessGetData:', error.message);
    });

    dispatch(asyncReportSchedule());
  }, [dispatch]);

  const handleClickClose = () => {   
    handleClose();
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

  const columns = [
    { name: "name", align: "center" },
    { name: "action", align: "center" },
  ];

  function list() {
    const emailData = assignment.filter((item, index, self) =>
      index === self.findIndex((t) => (
        t.email === item.email
      ))
    );
    let listPush = []
      emailData.map((row) => {
        let list = {
          name: <Function job={row.name} />,
          action: (
              <><Link
              component={Link} to={`/assignment/preview/${handleSave}/${row.email}`} target='_blank'>
                <FilePresentIcon fontSize="small"/>
              </Link></>
            )
        }
        listPush.push(list)   
      })
    return listPush
  }

  return (
    <div>
      <Dialog maxWidth="md" open={status} onClose={handleClickClose}>
        <DialogTitle>{desc}</DialogTitle>
        <DialogContent>
          <Accordion>
            <AccordionSummary
              expandIcon={<ArrowDownwardIcon />}
              aria-controls="panel1-content"
              id="panel1-header"
            >
              <Typography>Detail Activity</Typography>
            </AccordionSummary>
            <AccordionDetails>
              <CollapsibleTable dataRow={data}/>
            </AccordionDetails>
          </Accordion>
          <Accordion>
            <AccordionSummary
              expandIcon={<ArrowDownwardIcon />}
              aria-controls="panel2-content"
              id="panel2-header"
            >
              <Typography>Assignment</Typography>
            </AccordionSummary>
            <AccordionDetails>
              <Table columns={columns} rows={list()} />
            </AccordionDetails>
          </Accordion>
          {/* <Accordion>
            <AccordionSummary
              expandIcon={<ArrowDownwardIcon />}
              aria-controls="panel2-content"
              id="panel2-header"
            >
              <Typography>Third party</Typography>
            </AccordionSummary>
            <AccordionDetails>
              
            </AccordionDetails>
          </Accordion> */}
        </DialogContent>
        <DialogActions>
          <Button onClick={handleClickClose}>Close</Button>
        </DialogActions>
      </Dialog>
    </div>
  );
}

FormDialog.propTypes = {
    status: PropTypes.bool,
    desc: PropTypes.string,
    handleClose: PropTypes.func.isRequired,
    handleSave: PropTypes.func.isRequired,
    data: PropTypes.string,
  };
  
export default FormDialog;