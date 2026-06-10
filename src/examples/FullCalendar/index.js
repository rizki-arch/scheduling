import React, { useEffect, useState } from 'react';
import PropTypes from "prop-types";

// @mui material components
import Card from "@mui/material/Card";
import Icon from "@mui/material/Icon";
import Button from '@mui/material/Button';
import ButtonGroup from '@mui/material/ButtonGroup';
import TuneIcon from '@mui/icons-material/Tune';
import CalendarMonthIcon from '@mui/icons-material/CalendarMonth';
import CreditCardIcon from '@mui/icons-material/CreditCard';
import CalendarViewMonthIcon from '@mui/icons-material/CalendarViewMonth';
import { Tooltip } from 'bootstrap';

import {
  Box,
  Typography,
  Stack,
  IconButton
} from "@mui/material"

import {
  ChevronLeft as ChevronLeftIcon,
  ChevronRight as ChevronRightIcon,
} from "@mui/icons-material"

// Dashboard MUI components
import ArgonBox from "components/ArgonBox";
import ArgonTypography from "components/ArgonTypography";

// FullCalendar
import FullCalendar from '@fullcalendar/react'
import dayGridPlugin from '@fullcalendar/daygrid'

import List from './list'; 
import Table from './table';
 
function FullCalendarView({ data, loadSchedule, content }) {
  const [activeContent, setActiveContent] = React.useState(content);
  const [selectedYear, setSelectedYear] = useState(new Date().getFullYear());
  const [dataList, setData] = React.useState([]);
  const listEvents = []
  const listCalendar = []
  let tooltipInstance = null;

  useEffect(() => {
    const filteredList = listEvents.filter((item) => {
      const itemDate = new Date(item.date);
      return (
        itemDate.getFullYear() === selectedYear
      );
    });
    setData(filteredList)
  }, [data]);


  data.map((data, index) => {
      let colorEvent = '';
      let rgb = '';
      let rgba = '';
      let lists = {}
      if (data.status == 'PLAN') {
        colorEvent = 'yellow';
        rgb = '#ECEF11';
        rgba = '#B2C936';
        lists = {
          id: data.id,
          title: data.title,
          destination: data.destination,
          date: data.plan_date,
          status: data.status,
          color: colorEvent,
          rgb,
          rgba,
          activity: data.title
        }
      } else if (data.status == 'CONFIRMED'){
        colorEvent = 'green';
        rgb = '#009900';
        rgba = '#00CC00';
        lists = {
          id: data.id,
          title: data.title,
          destination: data.destination,
          date: data.plan_date,
          status: data.status,
          color: colorEvent,
          rgb,
          rgba,
          activity: data.title
        }
      } else{
        colorEvent = 'blue';
        rgb = '#1171EF';
        rgba = '#11CDEF';
        lists = {
          id: data.id,
          title: data.title,
          destination: data.destination,
          date: data.plan_date,
          status: data.status,
          color: colorEvent,
          rgb,
          rgba,
          activity: data.title
        }
      }
      let list = {
        id: data.id,
        title: data.title,
        destination: data.destination,
        date: data.plan_date,
        status: data.status,
        color: colorEvent,
        rgb,
        rgba,
        activity: data.title
      }

      listEvents.push(list)
      listCalendar.push(lists)
  })


  const handleMouseEnter = (info) => {
    tooltipInstance = new Tooltip(info.el, {
      title: info.event.extendedProps.activity+' - '+info.event.extendedProps.destination+' - '+info.event.extendedProps.status,
      html: true,
      placement: "top",
      trigger: "hover",
      container: "body"
    });
    tooltipInstance.show();   
  };

  const handleMouseLeave = (info) => {
    if (tooltipInstance) {
      tooltipInstance.dispose();
      tooltipInstance = null;
    }
  };

  const handleSelectedYear = (year) => {
    const filteredList = listEvents.filter((item) => {
      const itemDate = new Date(item.date);
      return (
        itemDate.getFullYear() === year
      );
    });
    setData(filteredList)
    setSelectedYear(year)
  };

  const onLoadSchedulefull = () => {
    loadSchedule();
  };

  const [currentYear, setCurrentYear] = useState(new Date().getFullYear());

  const handlePrevYear = () => {
    const prevYear = currentYear - 1;
    setCurrentYear(prevYear);
    
    const filteredList = listEvents.filter((item) => {
      const itemDate = new Date(item.date);
      return itemDate.getFullYear() === prevYear;
    });
    setData(filteredList);
  };
  
  const handleNextYear = () => {
    const nextYear = currentYear + 1;
    setCurrentYear(nextYear);
    
    const filteredList = listEvents.filter((item) => {
      const itemDate = new Date(item.date);
      return itemDate.getFullYear() === nextYear;
    });
    setData(filteredList);
  };

  function getHeader() {
    return <ArgonBox display="flex" justifyContent="space-between" alignItems="center" pt={3} px={2} mb={3}>
        <ArgonBox color="text" lineHeight={0}>
          <Box sx={{ display: 'flex', justifyContent: 'center', mb: 1, gap: 1 }}>
            <Stack direction="row" alignItems="center" spacing={1}>
                <IconButton size="small" onClick={handlePrevYear}>
                  <ChevronLeftIcon />
                </IconButton>
                <Typography
                  sx={{ fontWeight: 600, minWidth: 150, textAlign: "center" }}
                >
                  {currentYear}
                </Typography>
                <IconButton size="small" onClick={handleNextYear}>
                  <ChevronRightIcon />
                </IconButton>
              </Stack>
          </Box>
        </ArgonBox>
        <ArgonBox display="flex" alignItems="flex-start"> 
          <ButtonGroup variant="outlined" aria-label="Basic button group">
            <Button onClick={() => handleChangeList('2')}><CalendarViewMonthIcon color='text' /></Button>
            <Button onClick={() => handleChangeList('1')}><CreditCardIcon color='text'/></Button>
            <Button onClick={() => handleChangeList('0')}><CalendarMonthIcon color='text'/></Button>
          </ButtonGroup>      
        </ArgonBox>
      </ArgonBox>
  }

  function getContent(step) {
    switch (step) {
      case '0':
        return <FullCalendar
                plugins={[ dayGridPlugin ]}
                eventMouseEnter={handleMouseEnter}
                eventMouseLeave={handleMouseLeave}
                initialView="dayGridMonth"
                weekends={true}
                events={listCalendar}
              />
      case '1':
        return <List 
                lists={listEvents}
                loadFullSchedule={onLoadSchedulefull}
                selectedYear={currentYear}
              />
      case '2':
        return <Table 
                lists={dataList}
                loadFullSchedule={onLoadSchedulefull}
                year={currentYear}
              />
      default:
        return 'Unknown content'
    }
  }

  const handleChangeList = (params) => {   
    setActiveContent(params);    
  };

  const renderCalendar = (
    <ArgonBox p={2}>
      <React.Fragment>
        {getHeader()}
      </React.Fragment>

      <ArgonBox mb={2}>
        <ArgonTypography component="div" variant="button" fontWeight="regular" color="text">
          <React.Fragment>
            {getContent(activeContent)}
          </React.Fragment>           
        </ArgonTypography>
      </ArgonBox>
    </ArgonBox>
  );

  return <Card>{renderCalendar}</Card>;
}

// Typechecking props for the FullCalendar
FullCalendarView.propTypes = {
  data: PropTypes.array.isRequired,
  loadSchedule: PropTypes.func.isRequired,
  content: PropTypes.string
};

export default FullCalendarView;