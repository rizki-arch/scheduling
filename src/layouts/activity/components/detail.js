import React, { useEffect, useState } from "react";
import { useSelector, useDispatch } from 'react-redux';
import { useParams } from "react-router-dom";
// @mui material components

// Dashboard MUI components
import ArgonBox from "components/ArgonBox";
import ArgonTypography from "components/ArgonTypography";

import AppBar from '@mui/material/AppBar';
import Toolbar from '@mui/material/Toolbar';
import MenuIcon from '@mui/icons-material/Menu';
import IconButton from '@mui/material/IconButton';
import { styled, alpha } from '@mui/material/styles';
import { useArgonController } from "context";
import ArgonButton from "components/ArgonButton";
import {
  Container,
  Grid,
  Box,
  Typography,
  Button,
  TextField,
  Chip,
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  Card,
  CardContent,
  CardHeader,
  Divider,
  Alert,
  Stack,
  createTheme,
  ThemeProvider,
  CssBaseline,
  Avatar,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  Paper,
  Accordion,
  AccordionSummary,
  AccordionDetails,
} from "@mui/material"
import CheckCircleIcon from "@mui/icons-material/CheckCircle"
import CancelIcon from "@mui/icons-material/Cancel"
import DownloadIcon from "@mui/icons-material/Download"
import ArrowBackIcon from "@mui/icons-material/ArrowBack"
import LocationOnIcon from "@mui/icons-material/LocationOn"
import EventIcon from "@mui/icons-material/Event"
import GroupIcon from "@mui/icons-material/Group"
import AccountBalanceWalletIcon from "@mui/icons-material/AccountBalanceWallet"
import PersonIcon from "@mui/icons-material/Person"
import ExpandMoreIcon from "@mui/icons-material/ExpandMore"

// Dashboard MUI examples
import DashboardLayout from "examples/LayoutContainers/DashboardLayout";
import DashboardNavbar from "examples/Navbars/DashboardNavbar";
import { asyncSetApproval } from 'redux/documentation/action'

const bgImage =
  "https://raw.githubusercontent.com/creativetimofficial/public-assets/master/argon-dashboard-pro/assets/img/profile-layout-header.jpg";

import { asyncPopulateActivityByIdScheduleGroupBy } from 'redux/activity/action'
import { asyncApprovalFinal, asyncUpdateApproval } from 'redux/approval/action'
import { updateScheduleApprove } from 'redux/schedule/action';
import { asyncGetScheduleById } from 'redux/update/action';
import UserService from "utils/keycloak";
import { convertDate } from 'utils/datetime';

import BasicTable from "examples/Tables/Basic";
import { useExpense } from 'hook/useExpense';

function Detail() {
  const {
    data = { 
      approve: "0"
    }
  } = useSelector((states) => states);

  const {
    createSubmission,
    isCreating
  } = useExpense();

  const dispatch = useDispatch();
  const { scheduleId } = useParams();
  const [activitys, setActivitys] = useState([]);
  const [approval, setApproval] = useState('Menunggu Persetujuan');
  // const [approvals, setApprovals] = useState([]);
  // const [approvalAccess, setApprovalAccess] = useState(false);
 
  useEffect(() => {
    // dispatch(asyncApprovalFinal(scheduleId))
    //   .then((responseData) => {
    //     if (responseData) {
    //       responseData.map((data, index) => {
    //         if(data.email === `${UserService.getUsername().email}`){
    //           return setApprovalAccess(true)
    //         }
    //       })
    //       setApprovals(responseData);
    //     } else {
    //       console.log('No data received');
    //     }       
    //   })
    //   .catch((error) => {
    //     console.log('Error in dispatching asyncProcessGetData:', error.message);
    // });

    dispatch(asyncPopulateActivityByIdScheduleGroupBy(scheduleId))
      .then((responseData) => {

        setActivitys(responseData);       
      })
      .catch((error) => {
        console.log('Error in dispatching asyncProcessGetData:', error.message);
      });

    dispatch(asyncGetScheduleById(scheduleId));

  }, [dispatch, scheduleId]);

  useEffect(() => {
    if(data.approve == '1'){
      setApproval('Disetujui'); 
    } else {
      setApproval('Menunggu Persetujuan'); 
    }  
  },[data.approve]);

  //   const handleClick = (event) => {      
  //     dispatch(asyncUpdateApproval({ id_schedule: scheduleId, email: UserService.getUsername().email, status: true, updated_at: new Date()}));
  //   };

  //   function list() {
  //     let listPush = []
  
  //     approvals.map((row) => {
  //       let list = {
  //         name: row.name,
  //         status: row.status? 'Approved':'waiting to be approved',
  //         approved: row.updated_at? convertDate(new Date(row.updated_at)) : '',
  //       }
  //       listPush.push(list)   
  //     })
  //     return listPush
  //   }

  //   const ExpandMore = styled((props) => {
  //     const { expand, ...other } = props;
  //     return <IconButton {...other} />;
  //   })(({ theme, expand }) => ({
  //     transform: !expand ? 'rotate(0deg)' : 'rotate(180deg)',
  //     marginLeft: 'auto',
  //     transition: theme.transitions.create('transform', {
  //       duration: theme.transitions.duration.shortest,
  //     }),
  //   }));

  const [review, setReview] = useState({
    status: "",
    catatan: "",
  })

  const [openDialog, setOpenDialog] = useState(false)
  const [successDialog, setSuccessDialog] = useState(false)
  const [successMessage, setSuccessMessage] = useState("")

  const handleReviewChange = (e) => {
    const { name, value } = e.target
    setReview((prev) => ({
      ...prev,
      [name]: value,
    }))
  }

  const handleOpenDialog = () => {
    setOpenDialog(true)
  }

  const handleCloseDialog = () => {
    setOpenDialog(false)
  }

  const handleSubmitReview = (status) => {
    let action = ''
    if (status === "Persetujuan") {
      action = 1
//  submission kegiatan ke aplikasi expensess
      activitys.map((row) => {
        console.log(row)
        let params = {
          "request_type": 'BUSINESS_TRIP',
          "request_mode": 'REQUEST',
          "reference_expense_id": null,
          "company_id": 1,
          "employee_id": row.detail?.resource_employee_id,
          "expense_purpose_id": 6,
          "purpose_title": row.title,
          "currency": 'IDR',
          "has_assignment_letter": true,
          "assignment_letter_no": '123',
          "assignment_start_date": row.plan_date,
          "assignment_end_date": row.plan_date,
        };

        createSubmission(params)
        // const params = {
        //   "coa_id": row.id,
        //   "description": 'SPPD,
        //   "amount": row.title,
        //   "currency": 'IDR'
        // }

        
      })

    } else {
      action = 0
    }

    let data = [{
      id_schedule: scheduleId,
      email: 'devi.andriani@mutucertification.com',
      status:  action ? true : false
    }]
    dispatch(asyncSetApproval(data));

    dispatch(updateScheduleApprove({ id: scheduleId, approve: action }));
    setOpenDialog(false)
  } 

  const handleCloseSuccess = () => {
    setSuccessDialog(false)
  }

  const handleApprove = () => {
    setReview((prev) => ({ ...prev, status: "approved" }))
    handleOpenDialog()
  }

  const handleReject = () => {
    setReview((prev) => ({ ...prev, status: "rejected" }))
    handleOpenDialog()
  }

  const getStatusColor = (status) => {
    switch (status) {
      case "approved":
        return "success"
      case "rejected":
        return "error"
      case "pending":
        return "warning"
      default:
        return "default"
    }
  }

  const getStatusLabel = (status) => {
    switch (status) {
      case "approved":
        return "Disetujui"
      case "rejected":
        return "Ditolak"
      case "pending":
        return "Menunggu Persetujuan"
      default:
        return "Tidak Diketahui"
    }
  }

  const getDepartmentColor = (dept) => {
    const colors = {
      PPC: "#3b82f6",
      Finance: "#06b6d4",
      Operations: "#f59e0b",
    }
    return colors[dept] || "#6b7280"
  }

  const getInitials = (nama) => {
    return nama
      .split(" ")
      .map((n) => n[0])
      .join("")
      .toUpperCase()
  }

  return (
      <DashboardLayout
        sx={{
          backgroundImage: ({ functions: { rgba, linearGradient }, palette: { gradients } }) =>
            `${linearGradient(
              rgba(gradients.info.main, 0.6),
              rgba(gradients.info.state, 0.6)
            )}, url(${bgImage})`,
          backgroundPositionY: "50%",
        }}
      >
        <DashboardNavbar />
          <ArgonBox position="relative" mb={3}>
            <Grid container spacing={3}>
              <Grid item xs={12} md={2}></Grid>

              <Grid item xs={12} md={8}>
                <Card>
                  <ArgonBox pt={3} px={2}>
                    <Box sx={{ flexGrow: 1 }}>
                      <AppBar position="static">
                        <Toolbar>
                          <IconButton
                            size="large"
                            edge="start"
                            color="inherit"
                            aria-label="open drawer"
                            sx={{ mr: 2 }}
                          >
                            <MenuIcon />
                          </IconButton>

                          <Typography
                            variant="h6"
                            noWrap
                            component="div"
                            sx={{ flexGrow: 1, display: { xs: 'none', sm: 'block' } }}
                          >
                            Activity
                          </Typography>

                          {/* {activity.status === "pending" && (
                            <Alert
                              severity="warning"
                              sx={{
                                mb: 3,
                                backgroundColor: "#fef3c7",
                                color: "#92400e",
                                border: "1px solid #fcd34d",
                              }}
                            >
                              <Typography variant="body2">
                                <strong>Status kegiatan: Menunggu Persetujuan</strong> - Silakan review dan berikan keputusan
                                persetujuan
                              </Typography>
                            </Alert>
                          )} */}

                          {/* {approvalAccess? <Button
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
                                Approve
                              </ArgonTypography>
                            </Button> : ""}                                  */}
                        </Toolbar>
                      </AppBar>
                    </Box>
                    
                    <Grid container spacing={3}>
                      {/* Activity Details */}
                      <Grid item xs={12}>
                        {/* Activity Overview Card */}
                        <Card sx={{ mb: 3 }}>
                          <CardHeader title="Detail Kegiatan" titleTypographyProps={{ variant: "h6" }} sx={{ pb: 2 }} />
                          <Divider />
                          <CardContent sx={{ pt: 3 }}>
                            <Grid container spacing={3}>
                              <Grid item xs={12} sm={6}>
                                <Box sx={{ display: "flex", alignItems: "flex-start", gap: 2 }}>
                                  <EventIcon sx={{ color: "#2563eb", mt: 0.5 }} />
                                  <Box>
                                    <Typography variant="caption" sx={{ color: "#64748b", textTransform: "uppercase" }}>
                                      Tanggal Rencana
                                    </Typography>
                                    <Typography variant="body2" sx={{ color: "#0f172a", fontWeight: 500 }}>
                                      {convertDate(activitys[0]?.plan_date)}
                                    </Typography>
                                  </Box>
                                </Box>
                              </Grid>

                              <Grid item xs={12} sm={6}>
                                <Box sx={{ display: "flex", alignItems: "flex-start", gap: 2 }}>
                                  <EventIcon sx={{ color: "#2563eb", mt: 0.5 }} />
                                  <Box>
                                    <Typography variant="caption" sx={{ color: "#64748b", textTransform: "uppercase" }}>
                                      Tanggal Mulai
                                    </Typography>
                                    <Typography variant="body2" sx={{ color: "#0f172a", fontWeight: 500 }}>
                                      {/* {activity.tanggalSelesai} */}
                                    </Typography>
                                  </Box>
                                </Box>
                              </Grid>

                              <Grid item xs={12} sm={6}>
                                <Box sx={{ display: "flex", alignItems: "flex-start", gap: 2 }}>
                                  <LocationOnIcon sx={{ color: "#2563eb", mt: 0.5 }} />
                                  <Box>
                                    <Typography variant="caption" sx={{ color: "#64748b", textTransform: "uppercase" }}>
                                      Lokasi
                                    </Typography>
                                    <Typography variant="body2" sx={{ color: "#0f172a", fontWeight: 500 }}>
                                      {activitys[0]?.destination}
                                    </Typography>
                                  </Box>
                                </Box>
                              </Grid>

                              <Grid item xs={12} sm={6}>
                                <Box sx={{ display: "flex", alignItems: "flex-start", gap: 2 }}>
                                  <GroupIcon sx={{ color: "#2563eb", mt: 0.5 }} />
                                  <Box>
                                    <Typography variant="caption" sx={{ color: "#64748b", textTransform: "uppercase" }}>
                                      Jumlah Peserta
                                    </Typography>
                                    <Typography variant="body2" sx={{ color: "#0f172a", fontWeight: 500 }}>
                                      {/* {activity.peserta.length} */}
                                    </Typography>
                                  </Box>
                                </Box>
                              </Grid>

                              <Grid item xs={12} sm={6}>
                                <Box sx={{ display: "flex", alignItems: "flex-start", gap: 2 }}>
                                  <AccountBalanceWalletIcon sx={{ color: "#2563eb", mt: 0.5 }} />
                                  <Box>
                                    <Typography variant="caption" sx={{ color: "#64748b", textTransform: "uppercase" }}>
                                      Kegiatan
                                    </Typography>
                                    <Typography variant="body2" sx={{ color: "#0f172a", fontWeight: 500 }}>
                                      {activitys[0]?.title}
                                    </Typography>
                                  </Box>
                                </Box>
                              </Grid>

                              <Grid item xs={12} sm={6}>
                                <Box>
                                  <Typography variant="caption" sx={{ color: "#64748b", textTransform: "uppercase" }}>
                                    Kategori
                                  </Typography>
                                  <Box sx={{ mt: 1 }}>
                                    <Chip label='Laboratorium' color="primary" variant="filled" size="small" />
                                  </Box>
                                </Box>
                              </Grid>
                            </Grid>
                          </CardContent>
                        </Card>

                        {/* Participants Card */}
                        <Card sx={{ mb: 3 }}>
                          <CardHeader title="Daftar Peserta" titleTypographyProps={{ variant: "h6" }} sx={{ pb: 2 }} />
                          <Divider />
                          <CardContent sx={{ p: 0 }}>
                            <TableContainer>
                              <Table  sx={{ width: '100%', tableLayout: 'fixed' }}>
                                <TableBody>
                                  {activitys.map((participant, index) => (
                                    <TableRow
                                      key={participant.id}
                                      sx={{
                                        borderBottom: "1px solid #e2e8f0",
                                        "&:hover": { backgroundColor: "#f8fafc" },
                                      }}
                                    >
                                      <TableCell>
                                        <Box sx={{ display: "flex", alignItems: "center", gap: 2 }}>
                                          <Avatar
                                            sx={{
                                              width: 32,
                                              height: 32,
                                              backgroundColor: "#3b82f6",
                                              fontSize: "0.75rem",
                                              fontWeight: 600,
                                            }}
                                          >
                                            {getInitials(participant.name)}
                                          </Avatar>
                                          <Box>
                                            <Typography variant="body2" sx={{ color: "#0f172a", fontWeight: 500 }}>
                                              {participant.name}
                                            </Typography>
                                          </Box>
                                        </Box>
                                      </TableCell>
                                      <TableCell>
                                        <Chip
                                          label='PPC'
                                          size="small"
                                          sx={{
                                            backgroundColor: getDepartmentColor('PPC'),
                                            color: "#ffffff",
                                            fontWeight: 500,
                                          }}
                                        />
                                      </TableCell>
                                      <TableCell>
                                        <Typography variant="body2" sx={{ color: "#64748b", fontSize: "0.85rem" }}>
                                          {participant.email}
                                        </Typography>
                                      </TableCell>
                                    </TableRow>
                                  ))}
                                </TableBody>
                              </Table>
                            </TableContainer>
                          </CardContent>
                        </Card>

                        <Card sx={{ mb: 3 }}>
                          <CardHeader title="Informasi Tambahan" titleTypographyProps={{ variant: "h6" }} sx={{ pb: 0 }} />
                          <Divider />

                          {/* Organizer Info Accordion */}
                          <Accordion
                            sx={{
                              backgroundColor: "transparent",
                              boxShadow: "none",
                              border: "none",
                              "&:before": {
                                display: "none",
                              },
                            }}
                          >
                            <AccordionSummary
                              expandIcon={<ExpandMoreIcon />}
                              sx={{
                                py: 1.5,
                                px: 3,
                                borderBottom: "1px solid #e2e8f0",
                                "&:hover": {
                                  backgroundColor: "#f8fafc",
                                },
                                "& .MuiAccordionSummary-content": {
                                  my: 0,
                                },
                              }}
                            >
                              <PersonIcon sx={{ color: "#2563eb", mr: 1.5, mt: 0.25 }} />
                              <Typography variant="body2" sx={{ fontWeight: 600, color: "#0f172a" }}>
                                Informasi Lainnya
                              </Typography>
                            </AccordionSummary>
                            <AccordionDetails sx={{ py: 2.5, px: 3 }}>
                              {/* <Grid container spacing={3}>
                                <Grid item xs={12} sm={6}>
                                  <Typography
                                    variant="caption"
                                    sx={{
                                      color: "#64748b",
                                      textTransform: "uppercase",
                                      fontWeight: 600,
                                      display: "block",
                                      mb: 0.75,
                                    }}
                                  >
                                    Penanggung Jawab
                                  </Typography>
                                  <Typography variant="body2" sx={{ color: "#0f172a", fontWeight: 500 }}>
                                    {activity.penanggungJawab}
                                  </Typography>
                                </Grid>

                                <Grid item xs={12} sm={6}>
                                  <Typography
                                    variant="caption"
                                    sx={{
                                      color: "#64748b",
                                      textTransform: "uppercase",
                                      fontWeight: 600,
                                      display: "block",
                                      mb: 0.75,
                                    }}
                                  >
                                    Email
                                  </Typography>
                                  <Typography variant="body2" sx={{ color: "#0f172a", fontWeight: 500 }}>
                                    {activity.email}
                                  </Typography>
                                </Grid>
                              </Grid> */}
                            </AccordionDetails>
                          </Accordion>

                          {/* Documents Accordion */}
                          <Accordion
                            sx={{
                              backgroundColor: "transparent",
                              boxShadow: "none",
                              border: "none",
                              "&:before": {
                                display: "none",
                              },
                            }}
                          >
                            <AccordionSummary
                              expandIcon={<ExpandMoreIcon />}
                              sx={{
                                py: 1.5,
                                px: 3,
                                "&:hover": {
                                  backgroundColor: "#f8fafc",
                                },
                                "& .MuiAccordionSummary-content": {
                                  my: 0,
                                },
                              }}
                            >
                              <DownloadIcon sx={{ color: "#2563eb", mr: 1.5, mt: 0.25 }} />
                              <Typography variant="body2" sx={{ fontWeight: 600, color: "#0f172a" }}>
                                Dokumen Pendukung
                              </Typography>
                            </AccordionSummary>
                            <AccordionDetails sx={{ py: 2.5, px: 3 }}>
                              {/* <Stack spacing={1.5}>
                                {activity.dokumen.map((doc, index) => (
                                  <Box
                                    key={index}
                                    sx={{
                                      display: "flex",
                                      alignItems: "center",
                                      justifyContent: "space-between",
                                      p: 1.5,
                                      backgroundColor: "#f8fafc",
                                      borderRadius: "6px",
                                      border: "1px solid #e2e8f0",
                                      "&:hover": {
                                        backgroundColor: "#f1f5f9",
                                      },
                                    }}
                                  >
                                    <Typography variant="body2" sx={{ color: "#0f172a", fontWeight: 500 }}>
                                      {doc.nama}
                                    </Typography>
                                    <Button
                                      size="small"
                                      startIcon={<DownloadIcon />}
                                      onClick={() => console.log(`Download ${doc.nama}`)}
                                      sx={{
                                        color: "#2563eb",
                                        textTransform: "none",
                                        fontWeight: 500,
                                        "&:hover": {
                                          backgroundColor: "#dbeafe",
                                        },
                                      }}
                                    >
                                      Download
                                    </Button>
                                  </Box>
                                ))}
                              </Stack> */}
                            </AccordionDetails>
                          </Accordion>
                        </Card>
                        {/* End Accordion Section */}

                        {/* Review & Approval Card */}
                        <Card>
                          <CardHeader
                            title="Persetujuan Kegiatan"
                            titleTypographyProps={{ variant: "h6" }}
                            sx={{ pb: 2 }}
                          />
                          <Divider />
                          <CardContent sx={{ pt: 3 }}>
                            <Stack spacing={3}>
                              {/* Current Status Box */}
                              <Paper
                                elevation={0}
                                sx={{
                                  backgroundColor: "#f0f9ff",
                                  border: "1px solid #bfdbfe",
                                  p: 2.5,
                                  borderRadius: "8px",
                                  display: "flex",
                                  alignItems: "center",
                                  justifyContent: "space-between",
                                }}
                              >
                                <Box>
                                  <Typography
                                    variant="caption"
                                    sx={{ color: "#0c4a6e", textTransform: "uppercase", fontWeight: 600 }}
                                  >
                                    Status Kegiatan
                                  </Typography>
                                  <Typography variant="body2" sx={{ color: "#0f172a", fontWeight: 600, mt: 0.5 }}>
                                    {/* {getStatusLabel(activity.status)} */}
                                  </Typography>
                                </Box>
                                <Chip
                                  label={approval}
                                  color='info'
                                  sx={{
                                    fontWeight: 600,
                                    fontSize: "0.85rem",
                                    color: "white", // ← Warna teks putih
                                    '& .MuiChip-label': {
                                      color: "white" // ← Pastikan label juga putih
                                    }
                                  }}
                                />
                              </Paper>

                              {/* Catatan Review Field */}
                              {/* <Box>
                                <Typography
                                  variant="caption"
                                  sx={{
                                    color: "#64748b",
                                    textTransform: "uppercase",
                                    fontWeight: 600,
                                    display: "block",
                                    mb: 1,
                                  }}
                                >
                                  Catatan Review
                                </Typography>
                                <TextField
                                  fullWidth
                                  name="catatan"
                                  value={review.catatan}
                                  onChange={handleReviewChange}
                                  multiline
                                  rows={5}
                                  placeholder="Masukkan catatan, pertimbangan, atau saran untuk kegiatan ini..."
                                  variant="outlined"
                                  sx={{
                                    "& .MuiOutlinedInput-root": {
                                      borderRadius: "8px",
                                      backgroundColor: "#ffffff",
                                    },
                                    "& .MuiOutlinedInput-notchedOutline": {
                                      borderColor: "#e2e8f0",
                                    },
                                  }}
                                />
                              </Box> */}
{/* devi.andriani@mutucertification.com */}
                              <Divider sx={{ my: 1 }} />
                              {UserService.getUsername().email === "rizki@mutucertification.com" && (
                                <Stack direction={{ xs: "column", sm: "row" }} spacing={2}>                            
                                  <ArgonButton
                                    fullWidth
                                    variant="contained"
                                    color="info"
                                    onClick={handleApprove}
                                    startIcon={<CheckCircleIcon />}
                                    sx={{ mt: 3, ml: 1 }}
                                  >
                                    Setujui Kegiatan
                                  </ArgonButton>

                                  <Button
                                    fullWidth
                                    variant="outlined"
                                    color="error"
                                    startIcon={<CancelIcon />}
                                    onClick={handleReject}
                                    sx={{
                                      py: 1.3,
                                      borderRadius: "8px",
                                      fontWeight: 600,
                                      fontSize: "0.95rem",
                                      borderColor: "#dc2626",
                                      color: "#dc2626",
                                      "&:hover": {
                                        backgroundColor: "#fee2e2",
                                        borderColor: "#dc2626",
                                      },
                                    }}
                                  >
                                    Tolak
                                  </Button>
                                </Stack>
                              )}                             
                            </Stack>
                          </CardContent>
                        </Card>
                      </Grid>
                    </Grid>
                  </ArgonBox>                   
                </Card>               
              </Grid>

              <Grid item xs={12} md={2}></Grid>
            </Grid>
          </ArgonBox>

          <Dialog open={openDialog} onClose={handleCloseDialog} maxWidth="sm" fullWidth>
            <DialogTitle sx={{ fontWeight: 700, color: "#0f172a", fontSize: "1.1rem" }}>
              Konfirmasi {review.status === "approved" ? "Persetujuan" : "Penolakan"}
            </DialogTitle>
            <Divider />
            <DialogContent sx={{ py: 3 }}>
              <Stack spacing={2.5}>
                <Alert
                  severity={review.status === "approved" ? "success" : "error"}
                  sx={{
                    backgroundColor: review.status === "approved" ? "#d1fae5" : "#fee2e2",
                    color: review.status === "approved" ? "#065f46" : "#7f1d1d",
                    border: `1px solid ${review.status === "approved" ? "#6ee7b7" : "#fca5a5"}`,
                  }}
                >
                  <Typography variant="body2">
                    Apakah Anda yakin ingin <strong>{review.status === "approved" ? "menyetujui" : "menolak"}</strong>{" "}
                    kegiatan "{activitys[0]?.title}" ini?
                  </Typography>
                </Alert>

                <Box>
                  <Typography variant="caption" sx={{ color: "#64748b", fontWeight: 600, textTransform: "uppercase" }}>
                    Catatan Akhir
                  </Typography>
                  <TextField
                    fullWidth
                    name="catatan"
                    value={review.catatan}
                    onChange={handleReviewChange}
                    multiline
                    rows={3}
                    placeholder="Tambahkan catatan atau alasan keputusan Anda..."
                    variant="outlined"
                    sx={{
                      mt: 1,
                      "& .MuiOutlinedInput-root": {
                        borderRadius: "8px",
                      },
                    }}
                  />
                </Box>
              </Stack>
            </DialogContent>
            <Divider />
            <DialogActions sx={{ p: 2, gap: 1 }}>
              <Button onClick={handleCloseDialog} sx={{ color: "#64748b", fontWeight: 600 }}>
                Batal
              </Button>
              <Button
                onClick={() => handleSubmitReview(review.status === "approved" ? "Persetujuan" : "Penolakan")}
                variant="contained"
                sx={{
                  borderRadius: "8px",
                  fontWeight: 600,
                  backgroundColor: review.status === "approved" ? "#059669" : "#dc2626",
                  color: "white !important"
                }}
              >
                Konfirmasi {review.status === "approved" ? "Persetujuan" : "Penolakan"}
              </Button>
            </DialogActions>
          </Dialog>
      </DashboardLayout>
  );
}

export default Detail;
