import React, { useEffect, useState, useMemo } from "react"; 
import PropTypes from 'prop-types';
import AppBar from '@mui/material/AppBar';
import Toolbar from '@mui/material/Toolbar';
import CloseIcon from '@mui/icons-material/Close';
import Slide from '@mui/material/Slide';
import {
  Box,
  Container,
  Paper,
  Typography,
  Chip,
  Card,
  CardContent,
  Grid,
  TextField,
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  Button,
  Avatar,
  Stack,
  useTheme,
  Select,
  MenuItem,
  FormControl,
  IconButton,
  Checkbox,
  Divider
} from "@mui/material"

import {
  ChevronLeft as ChevronLeftIcon,
  ChevronRight as ChevronRightIcon,
  ExpandMore as ExpandMoreIcon,
  ExpandLess as ExpandLessIcon,
  Add as AddIcon,
  Shield as ShieldIcon,
  Person,
  Close
} from "@mui/icons-material"
import DoneIcon from '@mui/icons-material/Done';

import { convertTZ, dateMonth } from 'utils/datetime';

const Transition = React.forwardRef(function Transition(props, ref) {
    return <Slide direction="up" ref={ref} {...props} />;
});

function TabPanel(props) {
  const { children, value, index, ...other } = props

  return (
    <div role="tabpanel" hidden={value !== index} id={`tabpanel-${index}`} aria-labelledby={`tab-${index}`} {...other}>
      {value === index && <Box sx={{ pt: 3 }}>{children}</Box>}
    </div>
  )
}


function FullScreenDialog({ action, handleCloseFullScreen, schedulingId, users, resources, clickSetParticipant, checkAll, activity, schedule, profession, position }) {  
  const handleClose = () => {
    handleCloseFullScreen();
  };

  const theme = useTheme()
  const [tabValue, setTabValue] = React.useState(0)
  const [filterPosition, setFilterPosition] = React.useState("ALL")
  const [search, setSearch] = React.useState("")
  const [selectedActivity, setSelectedActivity] = React.useState(null)
  const [openDialog, setOpenDialog] = React.useState(false)
  const [currentMonth, setCurrentMonth] = React.useState(new Date(2025, 10)) // November 2025
  const [requisite, setRequisite] = React.useState([])
  const [isCalendarExpanded, setIsCalendarExpanded] = React.useState(false)
  const [showTeamRecommendations, setShowTeamRecommendations] = React.useState(true)

  const dates = activity.map(item => new Date(item.activity_date));
  const uniqueActivities = Array.from(
    new Map(activity.map(item => [item.activity_date, item])).values()
  );
  // Mock data
  const activities = [
    {
      id: "1",
      name: "Audit QMS",
      description: "Quality Management System Audit",
      startDate: "2025-11-03",
      endDate: "2025-11-04",
      startTime: "09:00",
      endTime: "17:00",
      location: "Head Office",
      status: "scheduled",
      capacity: 10,
      resources: [
        { id: "r1", name: "DIDIK ABDURAHMAN", avatar: "D", email: "didik@company.com", department: "Auditor" },
      ],
    },
    {
      id: "2",
      name: "System Review",
      description: "System & Process Review",
      startDate: "2025-11-05",
      endDate: "2025-11-07",
      startTime: "09:00",
      endTime: "16:00",
      location: "Building A",
      status: "scheduled",
      capacity: 15,
      resources: [
        { id: "r2", name: "TONY ARIFIARACHMAN", avatar: "T", email: "tony@company.com", department: "Lead Auditor" },
        { id: "r3", name: "BAMBANG YUDI SUSANTO", avatar: "B", email: "bambang@company.com", department: "Auditor" },
      ],
    },
    {
      id: "3",
      name: "Assessment",
      description: "Assessment / Stage II",
      startDate: "2025-11-08",
      endDate: "2025-11-11",
      startTime: "09:00",
      endTime: "17:00",
      location: "Office",
      status: "ongoing",
      capacity: 8,
      resources: [
        { id: "r4", name: "ARKA ACHMAD HIDAYAT", avatar: "A", email: "arka@company.com", department: "Auditor" },
        { id: "r5", name: "ISYANA DEWI", avatar: "I", email: "isyana@company.com", department: "Auditor" },
      ],
    },
    {
      id: "4",
      name: "Surveillance",
      description: "Surveillance Audit",
      startDate: "2025-11-12",
      endDate: "2025-11-14",
      startTime: "10:00",
      endTime: "15:00",
      location: "Building B",
      status: "scheduled",
      capacity: 5,
      resources: [
        { id: "r1", name: "DIDIK ABDURAHMAN", avatar: "D", email: "didik@company.com", department: "Auditor" },
        { id: "r2", name: "TONY ARIFIARACHMAN", avatar: "T", email: "tony@company.com", department: "Lead Auditor" },
      ],
    },
  ]

  const auditorTeams = [ ];
  //   {
  //     id: "t1",
  //     name: "Team Audit Quality",
  //     isPermanent: true,
  //     createdDate: "2025-01-15",
  //     lead: {
  //       id: "r2",
  //       name: "TONY ARIFIARACHMAN",
  //       avatar: "T",
  //       email: "tony@company.com",
  //       department: "Lead Auditor",
  //     },
  //     members: [
  //       { id: "r2", name: "TONY ARIFIARACHMAN", avatar: "T", email: "tony@company.com", department: "Lead Auditor" },
  //       { id: "r3", name: "BAMBANG YUDI SUSANTO", avatar: "B", email: "bambang@company.com", department: "Auditor" },
  //       { id: "r4", name: "ARKA ACHMAD HIDAYAT", avatar: "A", email: "arka@company.com", department: "Auditor" },
  //     ],
  //   }
  // ]

  const handleActivityClick = (activities) => {
    setSelectedActivity(activities)
    setOpenDialog(true)
  }

  const handleCloseDialog = () => {
    setOpenDialog(false)
    setSelectedActivity(null)
  }

  function getDaysInMonth(date) {
    return new Date(date.getFullYear(), date.getMonth() + 1, 0).getDate()
  }

  function getFirstDayOfMonth(date) {
    const firstDay = new Date(date.getFullYear(), date.getMonth(), 1).getDay()
    return firstDay === 0 ? 6 : firstDay - 1
  }

  function getActivityForDay(auditorName, dayNum) {
    const dateStr = `2025-11-${String(dayNum).padStart(2, "0")}`
    return activities.find(
      (activity) => activity.resources.some((r) => r.name === auditorName) && activity.startDate === dateStr,
    )
  }

  function getStatusColor(status) {
    const statusMap = {
      scheduled: "info",
      ongoing: "warning",
      completed: "success",
      cancelled: "error",
    }
    return statusMap[status] || "default"
  }

  function getStatusLabel(status) {
    const labelMap = {
      scheduled: "Scheduled",
      ongoing: "Ongoing",
      completed: "Completed",
      cancelled: "Cancelled",
    }
    return labelMap[status] || status
  }

  const LeterAvatars = (name, size) => {
    return name.split(' ')[0][0];
  };

  const filteredResources = useMemo(() => {
    if (!search) return resources;
    return resources.filter(item =>
      item.resource_name.toLowerCase().includes(search.toLowerCase())
    );
  }, [resources, search]);

  const filteredUsers = useMemo(() => {
    if (!search) return users;
    return users.filter(item =>
      item.resource_name.toLowerCase().includes(search.toLowerCase())
    );
  }, [users, search]);

  const [positionModalOpen, setPositionModalOpen] = React.useState(false)
  const [pendingAuditor, setPendingAuditor] = React.useState(null)
  const [selectedPosition, setSelectedPosition] = useState(null)
  const [selectedCalendarAuditors, setSelectedCalendarAuditors] = React.useState([])
  const [positions, setPositions] = React.useState([])

  const handleCalendarAuditorToggle = (user) => {
    setPositions(user.sppd)
    const isAlreadySelected = selectedCalendarAuditors.some((a) => a.resource_id == user.resource_id)

    if (isAlreadySelected) {
      setSelectedCalendarAuditors((prev) => prev.filter((a) => a.resource_id !== user.resource_id))
    } else {
      setPendingAuditor(user)
      setSelectedPosition(null)
      setPositionModalOpen(true)
    }
  } 

  const handleCancelPosition = () => {
    setPositionModalOpen(false)
    setPendingAuditor(null)
    setSelectedPosition(null)
  }

  const handlePositionSelect = (positionId) => {
    setSelectedPosition(positionId)
  }

  const handleConfirmPosition = () => {
    if (pendingAuditor && selectedPosition) {
      const position = positions.find((p) => p.position_id === selectedPosition)
      if (position) {
        setSelectedCalendarAuditors((prev) => {
          const filteredKompetensi = pendingAuditor.sppd.filter(
            (k) => k.position_id == selectedPosition
          )

          const auditorWithFilteredKompetensi = {
            ...pendingAuditor,
            sppd: filteredKompetensi
          }

          return prev.some(a => a.resource_id === pendingAuditor.resource_id) 
          ? prev.filter((a) => a.resource_id !== pendingAuditor.resource_id) 
          : [
              ...prev,
              auditorWithFilteredKompetensi
            ]
        })
      }
      
    }
    setPositionModalOpen(false)
    setPendingAuditor(null)
    setSelectedPosition(null)
  }

  const handleSubmit = () => {
    console.log(selectedCalendarAuditors)
    clickSetParticipant(selectedCalendarAuditors)
  }

  
  return (
    <React.Fragment>
      <Dialog
        fullScreen
        open={action}
        onClose={handleClose}
        TransitionComponent={Transition}
      >
        
        <AppBar 
          position="absolute"
          color="default"
          elevation={0}
          sx={{
            position: 'relative',
            borderBottom: (t) => `1px solid ${t.palette.divider}`,
          }}
        >
          <Toolbar>
            <IconButton
              edge="start"
              color="inherit"
              onClick={handleClose}
              aria-label="close"
            >
              <CloseIcon />
            </IconButton>
            <Typography sx={{ ml: 2, flex: 1 }} variant="h6" component="div">
              Additional
            </Typography>
          </Toolbar>
        </AppBar>
          <Grid container justifyContent="center" spacing={3}>            
              <Grid item xs={12}>
                <Grid
                  container
                  spacing={2}
                  sx={{ justifyContent: 'center', alignItems: 'center' }}
                >
                  <Grid item xs={12} sm={12}>
                    <Box sx={{ minHeight: "100vh", bgcolor: "#f8fafc" }}>
                      <Container maxWidth="xl" sx={{ py: 3 }}>
                        {/* Activity Details Section */}
                        <Paper
                          sx={{
                            p: 3,
                            mb: 4,
                            borderRadius: 2,
                            background: "linear-gradient(135deg, #0d47a1 0%, #1565c0 100%)",
                            color: "#fff",
                            boxShadow: "0 4px 20px rgba(13, 71, 161, 0.15)",
                          }}
                        >
                          <Grid container spacing={3}>
                            <Grid item xs={12} sm={6} md={3}>
                              <Box>
                                <Typography variant="body2" sx={{ opacity: 0.8, display: "block", mb: 0.5 }}>
                                  Title
                                </Typography>
                                <Typography variant="body2" sx={{ fontWeight: 700 }}>
                                  {schedule.title}
                                </Typography>
                              </Box>
                            </Grid>
                            <Grid item xs={12} sm={6} md={3}>
                              <Box>
                                <Typography variant="body2" sx={{ opacity: 0.8, display: "block", mb: 0.5 }}>
                                  Destination
                                </Typography>
                                <Typography variant="body2" sx={{ fontWeight: 700 }}>
                                 {schedule.destination}
                                </Typography>
                              </Box>
                            </Grid>
                            <Grid item xs={12} sm={6} md={4}>
                              <Box>
                                <Typography variant="body2" sx={{ opacity: 0.8, display: "block", mb: 0.5 }}>
                                  Date Range
                                </Typography>
                                <Typography variant="body2" sx={{ fontWeight: 700 }}>
                                  {convertTZ(new Date(Math.min(...dates)))} - {convertTZ(new Date(Math.max(...dates)))}
                                </Typography>
                              </Box>
                            </Grid>
                            <Grid item xs={12} sm={6} md={2}>
                              <Box>
                                <Typography variant="body2" sx={{ opacity: 0.8, display: "block", mb: 0.5 }}>
                                  Detail
                                </Typography>
                                <Typography variant="body2" sx={{ fontWeight: 700 }}>
                                  
                                </Typography>
                              </Box>
                            </Grid>
                          </Grid>
                        </Paper>

                        {/* Main Content Grid */}
                        <Grid container spacing={3} sx={{ mb: 4 }}>
                          {/* Left Panel - Filter + Team Recommendations */}
                          <Grid item xs={12} md={3}>
                            {/* Team Recommendations */}
                            {showTeamRecommendations && (
                              <Paper
                                sx={{
                                  borderRadius: 2,
                                  boxShadow: "0 2px 8px rgba(0,0,0,0.08)",
                                  overflow: "hidden",
                                }}
                              >
                                <Box
                                  sx={{
                                    p: 2,
                                    background: "linear-gradient(135deg, #0d47a1 0%, #1565c0 100%)",
                                    color: "#fff",
                                    display: "flex",
                                    justifyContent: "space-between",
                                    alignItems: "center",
                                  }}
                                >
                                  <Typography variant="subtitle2" sx={{ fontWeight: 700 }}>
                                    Team Recommendations
                                  </Typography>
                                </Box>

                                <Box
                                  sx={{
                                    maxHeight: 700,
                                    overflowY: "auto",
                                    pr: 1,
                                    p: 2,
                                    "&::-webkit-scrollbar": {
                                      width: 6,
                                    },
                                    "&::-webkit-scrollbar-track": {
                                      bgcolor: "#f5f5f5",
                                      borderRadius: 3,
                                    },
                                    "&::-webkit-scrollbar-thumb": {
                                      bgcolor: "#bdbdbd",
                                      borderRadius: 3,
                                      "&:hover": {
                                        bgcolor: "#9e9e9e",
                                      },
                                    },
                                  }}
                                >
                                  <Stack spacing={2}>
                                    {auditorTeams.map((team) => (
                                      <Card
                                        key={team.id}
                                        sx={{
                                          border: "1px solid #e0e0e0",
                                          borderRadius: 1.5,
                                          cursor: "pointer",
                                          transition: "all 0.2s",
                                          "&:hover": {
                                            boxShadow: "0 4px 12px rgba(21, 101, 192, 0.2)",
                                            borderColor: "#1565c0",
                                          },
                                        }}
                                      >
                                        <CardContent sx={{ p: 2, "&:last-child": { pb: 2 } }}>
                                          <Box sx={{ display: "flex", justifyContent: "space-between", alignItems: "start", mb: 1 }}>
                                            <Box>
                                              <Typography variant="subtitle2" sx={{ fontWeight: 700, mb: 0.5 }}>
                                                {team.name}
                                              </Typography>
                                              <Typography variant="caption" sx={{ color: theme.palette.text.secondary }}>
                                                {team.members.length} members
                                              </Typography>
                                            </Box>
                                            {team.isPermanent && (
                                              <Chip
                                                icon={<ShieldIcon sx={{ fontSize: "1rem !important" }} />}
                                                label="Permanent"
                                                size="small"
                                                variant="outlined"
                                                sx={{ fontSize: "0.7rem", height: 24 }}
                                              />
                                            )}
                                          </Box>

                                          <Stack spacing={0.5} sx={{ mt: 1.5 }}>
                                            {/* Lead */}
                                            <Box sx={{ display: "flex", alignItems: "center", gap: 1 }}>
                                              <Avatar
                                                sx={{
                                                  width: 28,
                                                  height: 28,
                                                  background: "linear-gradient(135deg, #1565c0 0%, #42a5f5 100%)",
                                                  fontSize: "0.75rem",
                                                  fontWeight: 700,
                                                }}
                                              >
                                                {team.lead.avatar}
                                              </Avatar>
                                              <Box sx={{ flex: 1 }}>
                                                <Typography
                                                  variant="caption"
                                                  sx={{ fontWeight: 600, color: theme.palette.text.primary }}
                                                >
                                                  {team.lead.name}
                                                </Typography>
                                                <Typography
                                                  variant="caption"
                                                  sx={{ display: "block", color: "#d32f2f", fontSize: "0.65rem" }}
                                                >
                                                  LEAD
                                                </Typography>
                                              </Box>
                                            </Box>

                                            {/* Other members */}
                                            {team.members.slice(1).map((member) => (
                                              <Box key={member.id} sx={{ display: "flex", alignItems: "center", gap: 1 }}>
                                                <Avatar
                                                  sx={{
                                                    width: 28,
                                                    height: 28,
                                                    background: "#e0e0e0",
                                                    fontSize: "0.75rem",
                                                    color: theme.palette.text.secondary,
                                                    fontWeight: 700,
                                                  }}
                                                >
                                                  {member.avatar}
                                                </Avatar>
                                                <Typography
                                                  variant="caption"
                                                  sx={{ fontWeight: 500, color: theme.palette.text.primary }}
                                                >
                                                  {member.name}
                                                </Typography>
                                              </Box>
                                            ))}
                                          </Stack>
                                          

                                          <Button
                                            fullWidth
                                            variant="outlined"
                                            size="small"
                                            sx={{
                                              mt: 1.5,
                                              borderColor: "#1565c0",
                                              color: "#1565c0",
                                              fontWeight: 600,
                                              textTransform: "none",
                                              "&:hover": {
                                                bgcolor: "#f0f8f0",
                                                borderColor: "#0d47a1",
                                              },
                                            }}
                                          >
                                            Select Team
                                          </Button>
                                        </CardContent>
                                      </Card>
                                    ))}
                                  </Stack>
                                </Box>
                              </Paper>
                            )}
                          </Grid>

                          {/* Right Panel - Calendar Gantt */}
                          <Grid item xs={12} md={9}>
                            <Paper
                              sx={{
                                p: 3,
                                borderRadius: 2,
                                bgcolor: "#fff",
                                border: `2px solid #1565c0`,
                                boxShadow: "0 2px 8px rgba(0,0,0,0.08)",
                              }}
                            >
                              <Box sx={{ display: "flex", justifyContent: "space-between", alignItems: "center", mb: 3, px: 1 }}>
                                <FormControl sx={{ width: 300, mr: 1 }} size="small">
                                  <Select
                                    value={filterPosition}
                                    onChange={(e) => setFilterPosition(e.target.value)}
                                    sx={{
                                      borderRadius: 1.5,
                                      border: "1px solid #e0e0e0",
                                      "& .MuiOutlinedInput-notchedOutline": {
                                        borderColor: "#e0e0e0",
                                      },
                                      "&:hover .MuiOutlinedInput-notchedOutline": {
                                        borderColor: "#1565c0",
                                      },
                                      "&.Mui-focused .MuiOutlinedInput-notchedOutline": {
                                        borderColor: "#1565c0",
                                        borderWidth: "2px",
                                      },
                                    }}
                                  >
                                    <MenuItem value="ALL">
                                      <Box sx={{ fontWeight: 500 }}>===ALL===</Box>
                                    </MenuItem>
                                    {profession && Object.entries(profession).map(([key, item]) => (
                                      <MenuItem key={key} value={item.id}>{item.title}</MenuItem>
                                    ))}
                                  </Select>
                                </FormControl>

                                {/* Search */}
                                <FormControl fullWidth size="small">
                                  <TextField
                                    placeholder="Search resource"
                                    variant="outlined"
                                    size="small"
                                    fullWidth
                                    value={search}
                                    onChange={e => setSearch(e.target.value)}
                                    sx={{
                                      "& .MuiOutlinedInput-root": {
                                        borderRadius: 1,
                                      },
                                    }}
                                  />
                                </FormControl>

                                <Stack direction="row" alignItems="center" spacing={1}>
                                  <Typography
                                    sx={{ fontWeight: 600, minWidth: 150, textAlign: "center", color: theme.palette.text.primary }}
                                  >
                                    {currentMonth.getFullYear()}
                                  </Typography>

                                  <IconButton
                                    size="small"
                                    onClick={() => setIsCalendarExpanded(!isCalendarExpanded)}
                                    sx={{
                                      ml: 2,
                                      background: isCalendarExpanded ? "#1565c0" : "#e0e0e0",
                                      color: isCalendarExpanded ? "#fff" : "#757575",
                                      "&:hover": {
                                        background: isCalendarExpanded ? "#0d47a1" : "#bdbdbd",
                                      },
                                    }}
                                  >
                                    {isCalendarExpanded ? <ExpandLessIcon /> : <ExpandMoreIcon />}
                                  </IconButton>
                                </Stack>
                              </Box>

                              {isCalendarExpanded && (
                                <Box sx={{ overflowX: "auto" }}>
                                  <Box
                                    sx={{
                                      display: "table",
                                      width: "100%",
                                      borderCollapse: "collapse",
                                    }}
                                  >
                                    {/* Day Headers */}
                                    <Box
                                      sx={{
                                        display: "table-row",
                                        borderBottom: `2px solid ${theme.palette.divider}`,
                                      }}
                                    >
                                      <Box
                                        sx={{
                                          display: "table-cell",
                                          width: 50,
                                          p: 1,
                                          textAlign: "center",
                                          borderRight: `1px solid ${theme.palette.divider}`,
                                        }}
                                      >
                                        {/* <Checkbox
                                          size="small"
                                          checked={selectedCalendarAuditors.length === users.length}
                                          indeterminate={
                                            selectedCalendarAuditors.length > 0 && selectedCalendarAuditors.length < users.length
                                          }
                                          onChange={handleSelectAllAuditors}
                                          sx={{
                                            color: theme.palette.primary.main,
                                            "&.Mui-checked": {
                                              color: theme.palette.primary.main,
                                            },
                                          }}
                                        /> */}
                                      </Box>
                                      <Box
                                        sx={{
                                          display: "table-cell",
                                          width: 150,
                                          p: 1,
                                          fontWeight: 600,
                                          color: theme.palette.text.secondary,
                                          textAlign: "left",
                                          fontSize: "0.875rem",
                                        }}
                                      >
                                        Resources
                                      </Box>
                                      {uniqueActivities.map((day, idx) => (
                                        <Box
                                          key={idx}
                                          sx={{
                                            display: "table-cell",
                                            width: 50,
                                            p: 1,
                                            fontWeight: 500,
                                            color: theme.palette.text.secondary,
                                            textAlign: "center",
                                            fontSize: "0.875rem",
                                            borderRight: `1px solid ${theme.palette.divider}`,
                                          }}
                                        >
                                          {dateMonth(day.activity_date)}
                                        </Box>
                                      ))}
                                    </Box>
                                    </Box>
                                    <Box
                                      sx={{
                                        maxHeight: 500,
                                        overflowY: "auto",
                                        "&::-webkit-scrollbar": {
                                          width: 1,
                                        },
                                        "&::-webkit-scrollbar-track": {
                                          bgcolor: "#f1f1f1",
                                          borderRadius: 2,
                                        },
                                        "&::-webkit-scrollbar-thumb": {
                                          bgcolor: "#c1c1c1",
                                          borderRadius: 2,
                                          "&:hover": {
                                            bgcolor: "#a1a1a1",
                                          },
                                        },
                                      }}
                                    >
                                      <Box
                                        sx={{
                                          display: "table",
                                          width: "100%",
                                          borderCollapse: "collapse",
                                          tableLayout: "fixed",
                                        }}
                                      >
                                      {/* Auditor Rows with Day Numbers */}
                                      
                                        <Box
                                          sx={{
                                            display: "table-row-group",
                                          }}
                                        >
                                          {/* Auditor rows */}
                                          {filteredUsers.map(item => (
                                            <Box
                                              key={item.resource_id}
                                              sx={{
                                                display: "table-row",
                                                borderBottom: `1px solid ${theme.palette.divider}`,
                                                bgcolor: selectedCalendarAuditors.includes(item)
                                                  ? "rgba(21, 101, 192, 0.08)"
                                                  : "transparent",
                                                "&:hover": {
                                                  bgcolor: selectedCalendarAuditors.includes(item)
                                                    ? "rgba(21, 101, 192, 0.12)"
                                                    : "#fafafa",
                                                },
                                              }}
                                            >
                                              <Box
                                                sx={{
                                                  display: "table-cell",
                                                  width: 50,
                                                  p: 1,
                                                  textAlign: "center",
                                                  borderRight: `1px solid ${theme.palette.divider}`,
                                                  verticalAlign: "middle",
                                                }}
                                              >
                                                <Checkbox
                                                  size="small"
                                                  checked={selectedCalendarAuditors.some(users => users.resource_id === item.resource_id)}
                                                  onChange={() => handleCalendarAuditorToggle(item)}
                                                  sx={{
                                                    color: theme.palette.primary.main,
                                                    "&.Mui-checked": {
                                                      color: theme.palette.primary.main,
                                                    },
                                                  }}
                                                />
                                              </Box>
                                              <Box
                                                sx={{
                                                  display: "table-cell",
                                                  width: 180,
                                                  p: 1,
                                                  fontSize: "0.875rem",
                                                  color: theme.palette.text.primary,
                                                  fontWeight: 500,
                                                  borderRight: `1px solid ${theme.palette.divider}`,
                                                  width: 150,
                                                }}
                                              >
                                                {item.resource_name}
                                              </Box>

                                              {Array.from({ length: uniqueActivities.length }).map((_, dayOfWeek) => {
                                                const firstDay = getFirstDayOfMonth(currentMonth)
                                                const dayNum = dayOfWeek - firstDay + 1
                                                const activity = getActivityForDay(item.resource_name, dayNum)
                                                const isValidDay = dayNum > 0 && dayNum <= getDaysInMonth(currentMonth)

                                                return (
                                                  <Box
                                                    key={`${item.resource_name}-${dayOfWeek}`}
                                                    onClick={() => activity && handleActivityClick(activity)}
                                                    sx={{
                                                      display: "table-cell",
                                                      width: 50,
                                                      p: 0.5,
                                                      minHeight: 50,
                                                      borderRight: `1px solid ${theme.palette.divider}`,
                                                      bgcolor: isValidDay ? "#fff" : "#fafafa",
                                                      cursor: activity ? "pointer" : "default",
                                                      position: "relative",
                                                    }}
                                                  >
                                                    {activity && (
                                                      <Box
                                                        sx={{
                                                          height: 28,
                                                          background: "linear-gradient(135deg, #1565c0 0%, #42a5f5 100%)",
                                                          borderRadius: 0.5,
                                                          display: "flex",
                                                          alignItems: "center",
                                                          justifyContent: "center",
                                                          cursor: "pointer",
                                                          transition: "all 0.2s",
                                                          "&:hover": {
                                                            background: "linear-gradient(135deg, #0d47a1 0%, #1565c0 100%)",
                                                            boxShadow: theme.shadows[4],
                                                          },
                                                        }}
                                                      />
                                                    )}
                                                  </Box>
                                                )
                                              })}
                                            </Box>
                                          ))}
                                          <Box
                                            sx={{
                                              display: "table-cell",
                                              width: 150,
                                              p: 1,
                                              fontWeight: 600,
                                              color: theme.palette.text.secondary,
                                              textAlign: "left",
                                              fontSize: "0.875rem",
                                            }}
                                          >
                                            Additional Resources
                                          </Box>
                                          {/* Internal */}
                                          {filteredResources.map(item => (
                                            <Box
                                              key={item.resource_id}
                                              sx={{
                                                display: "table-row",
                                                borderBottom: `1px solid ${theme.palette.divider}`,
                                                "&:hover": {
                                                  bgcolor: "#fafafa",
                                                },
                                              }}
                                            >
                                              <Box
                                                sx={{
                                                  display: "table-cell",
                                                  p: 1,
                                                  textAlign: "center",
                                                  borderRight: `1px solid ${theme.palette.divider}`,
                                                  verticalAlign: "middle",
                                                }}
                                              >
                                                <Checkbox
                                                  size="small"
                                                  checked={selectedCalendarAuditors.some(resources => resources.resource_id === item.resource_id)}
                                                  onChange={() => handleCalendarAuditorToggle(item)}
                                                  sx={{
                                                    color: theme.palette.primary.main,
                                                    "&.Mui-checked": {
                                                      color: theme.palette.primary.main,
                                                    },
                                                  }}
                                                />
                                              </Box>
                                              <Box
                                                sx={{
                                                  display: "table-cell",
                                                  p: 1,
                                                  fontSize: "0.875rem",
                                                  color: theme.palette.text.primary,
                                                  fontWeight: 500,
                                                  borderRight: `1px solid ${theme.palette.divider}`,
                                                  width: 150,
                                                }}
                                              >
                                                {item.resource_name}
                                              </Box>

                                              {Array.from({ length: uniqueActivities.length }).map((_, dayOfWeek) => {
                                                const firstDay = getFirstDayOfMonth(currentMonth)
                                                const dayNum = dayOfWeek - firstDay + 1
                                                const activity = getActivityForDay(item.resource_name, dayNum)
                                                const isValidDay = dayNum > 0 && dayNum <= getDaysInMonth(currentMonth)

                                                return (
                                                  <Box
                                                    key={`${item.resource_name}-${dayOfWeek}`}
                                                    onClick={() => activity && handleActivityClick(activity)}
                                                    sx={{
                                                      display: "table-cell",
                                                      p: 0.5,
                                                      minHeight: 50,
                                                      borderRight: `1px solid ${theme.palette.divider}`,
                                                      bgcolor: isValidDay ? "#fff" : "#fafafa",
                                                      cursor: activity ? "pointer" : "default",
                                                      position: "relative",
                                                    }}
                                                  >
                                                    {activity && (
                                                      <Box
                                                        sx={{
                                                          height: 28,
                                                          background: "linear-gradient(135deg, #1565c0 0%, #42a5f5 100%)",
                                                          borderRadius: 0.5,
                                                          display: "flex",
                                                          alignItems: "center",
                                                          justifyContent: "center",
                                                          cursor: "pointer",
                                                          transition: "all 0.2s",
                                                          "&:hover": {
                                                            background: "linear-gradient(135deg, #0d47a1 0%, #1565c0 100%)",
                                                            boxShadow: theme.shadows[4],
                                                          },
                                                        }}
                                                      />
                                                    )}
                                                  </Box>
                                                )
                                              })}
                                            </Box>
                                          ))}
                                        </Box>
                                      </Box>
                                    </Box>
                                  
                                </Box>
                              )}
                            </Paper>

                            <Box sx={{ mt: 5 }}>                                                     
                                <Stack direction="row" spacing={1}
                                sx={{
                                  fontWeight: 700,
                                  color: theme.palette.text.primary,
                                  mb: 3,
                                  pb: 1.5,
                                  borderBottom: `2px solid #1565c0`,
                                }}
                                >
                                <Typography
                                  variant="h6"
                                  
                                >
                                  Team Selected : 
                                </Typography>
                                {requisite.map((row) => (
                                  <Chip
                                    label={row.profession}
                                    deleteIcon={<DoneIcon />}
                                    variant="outlined"
                                  />
                                ))}

                               
                                <Button
                                  onClick={handleSubmit}
                                  variant="contained"
                                  disabled={!selectedCalendarAuditors}
                                  startIcon={<AddIcon />}
                                  sx={{
                                    color: "#fff",
                                    borderRadius: 2,
                                    background: `linear-gradient(135deg, #0d47a1 0%, #1976d2 100%)`,
                                    "&:disabled": {
                                      background: theme.palette.action.disabledBackground,
                                    },
                                  }}
                                >
                                  Add a date participants
                                </Button>
                                </Stack>
                              

                              <Grid container spacing={3} sx={{ mt: 0.5 }}>
                                {selectedCalendarAuditors.map((resource) => (
                                  <Grid item xs={12} sm={6} md={4} key={resource.resource_id}>
                                    <Card
                                      sx={{
                                        borderRadius: 2,
                                        height: 250,
                                        boxShadow: "0 2px 8px rgba(0,0,0,0.08)",
                                        borderLeft: `4px solid #1565c0`,
                                        position: "relative",
                                        overflow: "visible",
                                        transition: "all 0.2s",
                                        "&:hover": {
                                          boxShadow: "0 4px 16px rgba(21, 101, 192, 0.15)",
                                        },
                                      }}
                                    >
                                      <CardContent sx={{ textAlign: "center", pb: 2.5 }}>
                                        <Avatar
                                          sx={{
                                            width: 80,
                                            height: 80,
                                            margin: "0 auto 16px",
                                            background: "linear-gradient(135deg, #1565c0 0%, #42a5f5 100%)",
                                            fontSize: "2rem",
                                            fontWeight: 700,
                                          }}
                                        >
                                          {LeterAvatars(resource.resource_name)}
                                        </Avatar>

                                        <Typography
                                          variant="subtitle1"
                                          sx={{
                                            fontWeight: 700,
                                            color: theme.palette.text.primary,
                                            mb: 1,
                                          }}
                                        >
                                          {resource.resource_name}
                                        </Typography>

                                        

                                        <Stack direction="row" spacing={1} justifyContent="center">
                                          <Chip
                                            label={resource.resource_type}
                                            size="small"
                                            variant="outlined"
                                            sx={{ fontSize: "0.7rem", fontWeight: 600 }}
                                          />
                                        </Stack>
                                        <Typography
                                          variant="caption"
                                          sx={{
                                            color: theme.palette.text.secondary,
                                            display: "block",
                                            mb: 2,
                                          }}
                                        >
                                          Employee Position : {resource.resource_type}
                                        </Typography>
                                      </CardContent>
                                    </Card>
                                  </Grid>
                                ))}
                              </Grid>
                            </Box>

                          </Grid>
                        </Grid>

                        {/* Activity Detail Dialog */}
                        <Dialog open={openDialog} onClose={handleCloseDialog} maxWidth="sm" fullWidth>
                          <DialogTitle>Activity Details</DialogTitle>
                          <DialogContent>
                            {selectedActivity && (
                              <Stack spacing={2} sx={{ mt: 2 }}>
                                <Box>
                                  <Typography variant="caption" sx={{ fontWeight: 600, color: theme.palette.text.secondary }}>
                                    Activity Name
                                  </Typography>
                                  <Typography variant="body1">{selectedActivity.name}</Typography>
                                </Box>

                                <Box>
                                  <Typography variant="caption" sx={{ fontWeight: 600, color: theme.palette.text.secondary }}>
                                    Description
                                  </Typography>
                                  <Typography variant="body2">{selectedActivity.description}</Typography>
                                </Box>

                                <Box>
                                  <Typography variant="caption" sx={{ fontWeight: 600, color: theme.palette.text.secondary }}>
                                    Date
                                  </Typography>
                                  <Typography variant="body2">
                                    {selectedActivity.startDate} - {selectedActivity.endDate}
                                  </Typography>
                                </Box>

                                <Box>
                                  <Typography variant="caption" sx={{ fontWeight: 600, color: theme.palette.text.secondary }}>
                                    Time
                                  </Typography>
                                  <Typography variant="body2">
                                    {selectedActivity.startTime} - {selectedActivity.endTime}
                                  </Typography>
                                </Box>

                                <Box>
                                  <Typography variant="caption" sx={{ fontWeight: 600, color: theme.palette.text.secondary }}>
                                    Location
                                  </Typography>
                                  <Typography variant="body2">{selectedActivity.location}</Typography>
                                </Box>

                                <Box>
                                  <Typography
                                    variant="caption"
                                    sx={{ fontWeight: 600, color: theme.palette.text.secondary, display: "block", mb: 1 }}
                                  >
                                    Status
                                  </Typography>
                                  <Chip
                                    label={getStatusLabel(selectedActivity.status)}
                                    color={getStatusColor(selectedActivity.status)}
                                    size="small"
                                    sx={{ mt: 1 }}
                                  />
                                </Box>

                                <Box>
                                  <Typography
                                    variant="caption"
                                    sx={{ fontWeight: 600, color: theme.palette.text.secondary, display: "block", mb: 1 }}
                                  >
                                    Assigned Resources
                                  </Typography>
                                  <Stack spacing={1}>
                                    {selectedActivity.resources.map((resource) => (
                                      <Box
                                        key={resource.id}
                                        sx={{
                                          p: 1.5,
                                          bgcolor: "#f5f5f5",
                                          borderRadius: 1,
                                          display: "flex",
                                          alignItems: "center",
                                          gap: 2,
                                        }}
                                      >
                                        <Avatar
                                          sx={{
                                            width: 40,
                                            height: 40,
                                            background: "linear-gradient(135deg, #1565c0 0%, #42a5f5 100%)",
                                          }}
                                        >
                                          {resource.avatar}
                                        </Avatar>
                                        <Box>
                                          <Typography variant="body2" sx={{ fontWeight: 600 }}>
                                            {resource.name}
                                          </Typography>
                                          <Typography variant="caption" sx={{ color: theme.palette.text.secondary }}>
                                            {resource.department}
                                          </Typography>
                                        </Box>
                                      </Box>
                                    ))}
                                  </Stack>
                                </Box>
                              </Stack>
                            )}
                          </DialogContent>
                          <DialogActions>
                            <Button onClick={handleCloseDialog}>Close</Button>
                          </DialogActions>
                        </Dialog>

                        <Dialog
                          open={positionModalOpen}
                          onClose={handleCancelPosition}
                          maxWidth="sm"
                          fullWidth
                          PaperProps={{
                            sx: {
                              borderRadius: 3,
                              overflow: "hidden",
                            },
                          }}
                        >
                          <DialogTitle
                            sx={{
                              background: `linear-gradient(135deg, #0d47a1 0%, #1976d2 100%)`,
                              color: "#fff",
                              display: "flex",
                              alignItems: "center",
                              justifyContent: "space-between",
                              py: 2,
                            }}
                          >
                            <Box sx={{ display: "flex", alignItems: "center", gap: 1 }}>
                              <Person />
                              <Typography variant="body2" fontWeight={600}>
                                Select Position
                              </Typography>
                            </Box>
                            <IconButton size="small" onClick={handleCancelPosition} sx={{ color: "#fff" }}>
                              <Close />
                            </IconButton>
                          </DialogTitle>
                          <DialogContent sx={{ py: 3, justifyContent: 'center' }}>
                            <Box sx={{ mb: 2, mt: 2 }}>
                              <Typography variant="h6" fontWeight={600} color="info">
                                {pendingAuditor?.resource_name}
                              </Typography>
                            </Box>
                            <Divider sx={{ mb: 3 }} />
                            <Typography variant="body2" color="text.secondary" sx={{ mb: 2 }}>
                              Select position in activity:
                            </Typography>
                            <Box sx={{ display: "flex", flexWrap: "wrap", gap: 1.5 }}>
                              {positions.map((position) => (
                                <Chip
                                  key={position?.position_id}
                                  label={`${position?.profession_name} - ${position.position_name}`}
                                  onClick={() => handlePositionSelect(position.position_id)}
                                  variant={selectedPosition === position.position_id ? "filled" : "outlined"}
                                  color={selectedPosition === position.position_id ? "primary" : "default"}
                                  sx={{
                                    minWidth: 300,
                                    px: 2,
                                    py: 2.5,
                                    fontSize: "0.95rem",
                                    fontWeight: selectedPosition === position.position_id ? 600 : 400,
                                    borderRadius: 2,
                                    cursor: "pointer",
                                    transition: "all 0.2s ease",
                                    borderWidth: 2,
                                    borderColor:
                                      selectedPosition === position.position_id ? theme.palette.primary.main : theme.palette.divider,
                                    bgcolor: selectedPosition === position.position_id ? theme.palette.primary.main : "transparent",
                                    color: selectedPosition === position.position_id ? "white" : theme.palette.text.primary,
                                    "&:hover": {
                                      borderColor: theme.palette.primary.main,
                                      bgcolor:
                                        selectedPosition === position.position_id
                                          ? theme.palette.primary.dark
                                          : "rgba(25, 118, 210, 0.08)",
                                    },
                                  }}
                                />
                              ))}
                            </Box>
                          </DialogContent>
                          <DialogActions sx={{ px: 3, py: 2, bgcolor: "#f5f7fa" }}>
                            <Button onClick={handleCancelPosition} variant="outlined" sx={{ borderRadius: 2 }}>
                              Batal
                            </Button>
                            <Button
                              onClick={handleConfirmPosition}
                              variant="contained"
                              disabled={!selectedPosition}
                              sx={{
                                color: "#fff",
                                borderRadius: 2,
                                background: `linear-gradient(135deg, #0d47a1 0%, #1976d2 100%)`,
                                "&:disabled": {
                                  background: theme.palette.action.disabledBackground,
                                },
                              }}
                            >
                              Konfirmasi
                            </Button>
                          </DialogActions>
                        </Dialog>
                      </Container>
                    </Box>
                  </Grid>
                </Grid>   
              </Grid>          
          </Grid>
      </Dialog>
    </React.Fragment>
  );
}

FullScreenDialog.propTypes = {
  handleCloseFullScreen: PropTypes.func,
  action: PropTypes.bool,
  schedulingId: PropTypes.string
};

export default FullScreenDialog;