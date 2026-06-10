import React, { useEffect, useState, useRef } from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { useNavigate } from "react-router-dom";
import PropTypes from "prop-types";
import { styled } from '@mui/material/styles';
import Grid from '@mui/material/Grid';
import Card from "@mui/material/Card";
import CardContent from '@mui/material/CardContent';
import CardActions from '@mui/material/CardActions';
import Icon from "@mui/material/Icon";
import Tooltip from "@mui/material/Tooltip";
import ArgonBox from "components/ArgonBox";
import ArgonTypography from "components/ArgonTypography";
import Collapse from '@mui/material/Collapse';
import IconButton from '@mui/material/IconButton';
import Button from '@mui/material/Button';
import ModeEditIcon from '@mui/icons-material/ModeEdit';
import DeleteForeverIcon from '@mui/icons-material/DeleteForever';
import Box from '@mui/material/Box';

// Modal
import Dialog from '@mui/material/Dialog';
import DialogActions from '@mui/material/DialogActions';
import DialogContent from '@mui/material/DialogContent';
import DialogContentText from '@mui/material/DialogContentText';
import DialogTitle from '@mui/material/DialogTitle';
import useMediaQuery from '@mui/material/useMediaQuery';
import { useTheme } from '@mui/material/styles';

import {
  Accordion,
  AccordionSummary,
  AccordionDetails,
  Chip,
  Fab,
  Zoom
} from "@mui/material";
import TodayIcon from '@mui/icons-material/Today';

import ArgonButton from "components/ArgonButton";
import FormDialog from "examples/Dialogs/Schedule/index";


// Data
import { fetchPixabayImages } from 'utils/pixabayImage';
import { asyncPopulateParticipants } from 'redux/confirmed/action';
import { asyncDeleteSchedule } from 'redux/schedule/action';

import { setScheduling } from 'redux/scheduling/scheduling';

function List({ lists, loadFullSchedule, selectedYear }) {
  const navigate = useNavigate();
  const ListItem = styled('li')(({ theme }) => ({
    margin: theme.spacing(0.5),
  }));

    const bgImage = "";
    const [open, setOpen] = React.useState(false);
    const theme = useTheme();
    const fullScreen = useMediaQuery(theme.breakpoints.down('md'));
    const dispatch = useDispatch();
    const [expanded, setExpanded] = React.useState('');
    const [detail, setDetails] = React.useState(false);
    const months = [
      "Januari", "Februari", "Maret", "April", "Mei", "Juni",
      "Juli", "Agustus", "September", "Oktober", "November", "Desember"
    ];
    const accordionRefs = useRef([]);
    const containerRef = useRef(null);

    const currentMonth = new Date().getMonth();
    const [expand, setExpand] = useState(currentMonth);
  
    const handleChange = (index) => (_event, isExpanded) => {
      setExpand(isExpanded ? index : false);
    };


    const ExpandMore = styled((props) => {
      const { expand, ...other } = props;
      return <IconButton {...other} />;
    })(({ theme, expand }) => ({
      transform: !expand ? 'rotate(0deg)' : 'rotate(180deg)',
      marginLeft: 'auto',
      transition: theme.transitions.create('transform', {
        duration: theme.transitions.duration.shortest,
      }),
    }));

    const {
      confirm = [],
      participan = []
    } = useSelector((states) => states);

    const handleExpandChange = (panel) => async (event) => {     
      if(expanded == panel){
        setExpanded('');
      } else { 
        await dispatch(asyncPopulateParticipants(panel));
        setExpanded(panel);
      }    
    };

    async function handleDeleteSchedule (id) {
      setOpen(false);
      await dispatch(asyncDeleteSchedule({ id_schedule: id}));
      loadFullSchedule()
    };

    const handleClickOpen = () => {
      setOpen(true);
    };

    const handleClose = () => {
      setOpen(false);
    };  

    const handleDetailsOpen = () => {
      setDetails(true);
    };

    const handleetailsClose = () => {
      setDetails(false);
    };

    const handleSave = () => {
      setDetails(false);
    };

    const [image, setImage] = React.useState('');
    useEffect(() => {
      const getImage = async () => {
        const images = await fetchPixabayImages("sun landscape");
        setImage(images);
      };
      getImage();
    }, []);

    const [showJumpButton, setShowJumpButton] = useState(false);

    useEffect(() => {
      // Expand current month
      setExpand(currentMonth);
      
      // Scroll setelah component selesai render
      const timer = setTimeout(() => {
        scrollToMonth(currentMonth);
      }, 800);
      
      return () => clearTimeout(timer);
    }, [currentMonth]);

    useEffect(() => {
      const handleScroll = () => {
        if (containerRef.current) {
          const { scrollTop } = containerRef.current;
          setShowJumpButton(scrollTop > 300);
        }
      };
      
      const container = containerRef.current;
      if (container) {
        container.addEventListener('scroll', handleScroll);
        return () => container.removeEventListener('scroll', handleScroll);
      }
    }, []);

    const scrollToMonth = (monthIndex) => {
      if (accordionRefs.current[monthIndex] && containerRef.current) {
        const container = containerRef.current;
        const accordion = accordionRefs.current[monthIndex];
        
        const containerRect = container.getBoundingClientRect();
        const accordionRect = accordion.getBoundingClientRect();
        
        // Calculate scroll position
        const scrollTop = accordion.offsetTop - container.offsetTop - 20;
        
        container.scrollTo({
          top: scrollTop,
          behavior: 'smooth'
        });
        
        // Expand the accordion
        setExpand(monthIndex);
      }
    };
    
    // Jump back to current month
    const jumpToCurrentMonth = () => {
      scrollToMonth(currentMonth);
    };

    const handleDetailSchedule = (id) => {
      dispatch(setScheduling(id));
      navigate(`/scheduled/add/${id}`)
    };
 
    return (
      <Box sx={{ position: 'relative', width: '100%' }}>
        <Box
          ref={containerRef}
          sx={{
            height: 'calc(100vh - 150px)',
            minHeight: '600px',
            maxHeight: '750px',
            overflowY: 'auto',
            overflowX: 'hidden',
            p: 2,
          }}
        >
          {months.map((monthName, index) => {
            const monthNumber = index + 1;
            const isCurrentMonth = index === currentMonth;

            const filteredList = lists.filter((item) => {
              const itemDate = new Date(item.date);
              return (
                itemDate.getFullYear() === selectedYear &&
                itemDate.getMonth() + 1 === monthNumber
              );
            });
    
            return (
              <Box
                key={index}
                ref={el => accordionRefs.current[index] = el}
                sx={{
                  mb: 2,
                }}
              >
                <Accordion
                  key={index}
                  expanded={expand === index}
                  onChange={handleChange(index)}
                  elevation={1}
                  sx={{
                    mb: 0,
                    borderRadius: 0,
                    boxShadow: "none",
                    backgroundColor: "transparent",
                    "&::before": { display: "none" },
                  }}
                >
                  <AccordionSummary>
                    <Box
                      sx={{
                        position: "relative",
                        height: 230,
                        width: "100%",
                        borderRadius: 0,
                        overflow: "hidden",
                      }}
                    >
                      {image && (
                        <Box
                          component="img"
                          src={image[index]}
                          alt="background"
                          sx={{
                            position: "absolute",
                            width: "100%",
                            height: "100%",
                            borderRadius: "8px",
                            backgroundImage: `url(${image})`,
                            backgroundRepeat: "no-repeat",
                            backgroundSize: "contain",
                            backgroundPosition: "center",
                            backgroundColor: "#000",
                          }}
                        />
                      )}
                      <Box
                        sx={{
                          position: "relative",
                          zIndex: 1,
                          display: "flex",
                          alignItems: "flex-end",
                          height: "100%",
                          p: 2,
                          color: "#fff",
                        }}
                      >
                        <ArgonTypography variant="h3" color="white">{ monthName }</ArgonTypography>
                      </Box>
                    </Box>
                  </AccordionSummary>
                  <AccordionDetails>

                    <Grid container spacing={2} mb={3}>
                      {filteredList.length > 0 ? (
                        filteredList.map((element) => (
                            <Grid key={element.id} item xs={12} md={6} xl={4}>
                        <Card
                          sx={({ functions: { linearGradient, rgba }, palette: { gradients } }) => ({
                              backgroundImage: `${linearGradient(
                              rgba(element.rgb, 0.75),
                              rgba(element.rgba, 0.75)
                              )}, url(${bgImage})`,
                              backgroundSize: "cover",
                              backgroundPosition: "center",
                          })}
                        >
                          <ArgonBox p={3} position="relative" lineHeight={0}>
                              <ArgonBox p={0}>
                              <ArgonBox display="flex" justifyContent="space-between">
                                  <ArgonTypography variant="h5" color="white">
                                  {element.title}
                                  </ArgonTypography>
                                  <ArgonBox textAlign="center" lineHeight={1}>
                                    <ArgonTypography variant="h1" color="white" fontWeight="bold">
                                        { new Date(element.date).getMonth() + 1 }
                                    </ArgonTypography>

                                    <ArgonTypography variant="button" color="white" fontWeight="regular">
                                    { new Date(element.date).getFullYear() }
                                    </ArgonTypography>
                                  </ArgonBox>
                              </ArgonBox>
                              <ArgonTypography variant="body2" color="white" fontWeight="regular">
                              {element.destination}
                              </ArgonTypography>
                              <ArgonTypography variant="body2" color="white" fontWeight="regular">
                              {element.status}
                              </ArgonTypography>
                              </ArgonBox>

                              <Tooltip title="Show More" placement="top" sx={{ cursor: "pointer" }}>
                              <ArgonBox onClick={handleExpandChange(element.id)} textAlign="center" color="white" py={0.5} lineHeight={0}>                   
                                  <ExpandMore
                                    expand={expanded === element.id}                    
                                    aria-expanded={expanded}
                                    aria-label="show more"
                                  >
                                      <Icon sx={{ fontWeight: "bold" }} color="inherit" fontSize="default">keyboard_arrow_down</Icon>
                                  </ExpandMore>
                              </ArgonBox>
                              </Tooltip>  
                              <Collapse in={expanded === element.id} timeout="auto" unmountOnExit>
                                <CardContent>
                                  <ArgonButton
                                    onClick={handleDetailsOpen}
                                    fullWidth
                                    variant="contained"
                                  >
                                  More Details
                                  </ArgonButton>  
                                  <FormDialog 
                                    status={detail}
                                    desc={element.title}
                                    handleClose={handleetailsClose}
                                    handleSave={element.id}
                                    data={confirm}
                                  />               
                                </CardContent>
                                <CardActions disableSpacing>
                                  <IconButton onClick={() => handleDetailSchedule(element.id)}>
                                    <ModeEditIcon />
                                  </IconButton>
                                  <IconButton aria-label="share" onClick={handleClickOpen}>
                                    <DeleteForeverIcon />
                                  </IconButton>
                                  <Dialog
                                    fullScreen={fullScreen}
                                    open={open}
                                    onClose={handleClose}
                                    aria-labelledby="responsive-dialog-title"
                                  >
                                    <DialogTitle id="responsive-dialog-title">
                                      {"Are you sure you want to delete this card?"}
                                    </DialogTitle>
                                    <DialogContent>
                                      <DialogContentText>
                                      {element.title} - {element.destination}
                                      </DialogContentText>
                                    </DialogContent>
                                    <DialogActions>
                                      <Button autoFocus onClick={handleClose}>
                                        Disagree
                                      </Button>
                                      <Button onClick={() => handleDeleteSchedule(element.id)} autoFocus>
                                        Agree
                                      </Button>
                                    </DialogActions>
                                  </Dialog>
                                </CardActions>
                              </Collapse>             
                          </ArgonBox>
                        </Card>
                      </Grid>
                        ))
                      ) : (
                        <Grid item xs={12}>
                          <Box
                            sx={{
                              p: 2,
                              textAlign: "center",
                              color: "gray",
                              fontStyle: "italic",
                            }}
                          >
                            No cards this month.
                          </Box>
                        </Grid>
                      )}
                    </Grid>
                  </AccordionDetails>
                </Accordion>
              </Box>
            );
          })}
      </Box>      
      {/* Month Navigation Quick Links (Optional) */}
      <Box sx={{ 
        display: 'flex', 
        flexWrap: 'wrap', 
        gap: 1, 
        mt: 2,
        justifyContent: 'center'
      }}>
        {months.map((month, index) => (
          <Chip
            key={index}
            label={month}
            onClick={() => scrollToMonth(index)}
            color={index === currentMonth ? 'info' : 'default'}
            size="small"
            variant={expand === index ? 'filled' : 'outlined'}
          />
        ))}
      </Box>

    </Box>
  )
}

List.propTypes = {
    lists: PropTypes.array.isRequired,
    loadFullSchedule: PropTypes.func.isRequired,
    year: PropTypes.any
};

export default List;