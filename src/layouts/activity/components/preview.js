import React, { useEffect, useState } from "react";
import { useSelector, useDispatch } from 'react-redux';
import { useParams } from "react-router-dom";
import PropTypes from 'prop-types';
// @mui material components
import Card from "@mui/material/Card";
import Grid from "@mui/material/Grid";
import { convertTZ } from "utils/datetime"

// Dashboard MUI components
import ArgonBox from "components/ArgonBox";

// Dashboard MUI examples
import DashboardLayout from "examples/LayoutContainers/DashboardLayout";
import DashboardNavbar from "examples/Navbars/DashboardNavbar";

const bgImage =
  "https://raw.githubusercontent.com/creativetimofficial/public-assets/master/argon-dashboard-pro/assets/img/profile-layout-header.jpg";

import { jsPDF } from "jspdf";
import 'jspdf-autotable';
import logo from './mutuagung.png';

// Data
import { asyncGetObjUser } from 'redux/user/action';
import { asyncActivityByEmail } from 'redux/activity/action'
import { asyncApprovalFinal } from 'redux/approval/action'
import UserService from "utils/keycloak";

function Preview() { 
  const { scheduleId, email } = useParams();
  const [approvals, setApprovals] = useState({
    "id": "",
    "id_schedule": "",
    "email": "",
    "status": false,
    "updated_at": null,
    "number_letter": 0
  });
  const [name, setName] = useState('');
  const [profession, setProfession] = useState('');
  const [address, setAddress] = useState('');
  const [unix, setUnix] = useState('');

  useEffect( () => {
    async function fetchDetailUser() {
      let data = await asyncGetObjUser({ email })
      console.log(data)
      setName(data.name)
      setProfession(data.profession)
      setAddress(data.description)
      setUnix(data.users_id.replace(/\D/g, ''))
    }

    fetchDetailUser()
  }, []);

  const {
      activity = [],
    } = useSelector((states) => states);
 
    const dispatch = useDispatch();

    useEffect(() => {
      const controller = new AbortController();
      
      dispatch(asyncActivityByEmail({id_schedule:scheduleId, email}));
      dispatch(asyncApprovalFinal(scheduleId))
      .then((responseData) => {
        if (responseData[0]) {
          setApprovals(responseData[0]);
        } else {
          console.log('No data received');
        }       
      })
      .catch((error) => {
        console.log('Error in dispatching asyncProcessGetData:', error.message);
      });

      return () => {
        controller.abort();
      };
    }, [dispatch, scheduleId]);
  const apiUrl = process.env.URL;
  const doc = new jsPDF("p", "mm", "a4");

function generateCounter() {
  let counter = approvals.number_letter;

  return function () {
    return `${counter.toString().padStart(4, '0')}${unix}`;
  };
}

const getNextCounter = generateCounter();

function generateRomanNumeral(date) {
  const months = [
    '', 'I', 'II', 'III', 'IV', 'V', 'VI', 'VII', 'VIII', 'IX', 'X', 'XI', 'XII'
  ];
  const romanMonth = months[date.getMonth() + 1];
  const romanYear = date.getFullYear();
  return `${romanMonth}/${romanYear}`;
}
const romanNumeral = generateRomanNumeral(approvals.updated_at ? new Date(approvals.updated_at) : new Date());

  // images
  // const imgData = logo;
  // const imgWidth = 35;
  // const imgHeight = 18;
  // const x = 10;
  // const y = 2;
  // doc.addImage(imgData, 'JPEG', x, y, imgWidth, imgHeight);

  // company
  // doc.setFont("times", "bold");
  // doc.text('PT MUTUAGUNG LESTARI TBK', 112, 19);

  // line
    // doc.setLineWidth(1);
    // doc.line(10, 20, 200, 20);

  // header
  doc.setFont("times", "bold");
  doc.setFontSize(18);
  doc.text('SURAT TUGAS', 75, 44);
  doc.setLineWidth(0.5);
  doc.line(73, 45, 122, 45);
  doc.setFontSize(12);
  doc.text('OFFICIAL ASSIGNMENT LETTER', 61, 50);
  
  doc.setFont("times", "normal");
  doc.text(`No`, 65, 55);

  doc.setFont("times", "normal");
  doc.text(`: ${getNextCounter()}.33/STO/${romanNumeral}`, 72, 55);

  // doc.setFont("times", "normal");
  // doc.text(`Num`, 68, 45);
  
  // -------- BAGIAN PENANDATANGAN --------
  doc.setFont("times");
  doc.setFontSize(12);
  doc.text("Yang bertanda tangan di bawah ini / The undersigned below:", 15, 63);
  // doc.setFont("times", "italic");
  // doc.setFontSize(10);
  // doc.text("The undersigned below:", 15, 63);
  
  // Table penandatangan
  doc.autoTable({
      startY: 70,
      theme: "grid",
      styles: { fontSize: 11 },
      head: [],
      body: [
          ["Pemberi Tugas / Authorized Signatory", "LUCIA DEVI ANDRIANI"],
          ["Jabatan / Title", "VP / Vice President / Pengelolaan Sumberdaya Manusia"]
      ],
      columnStyles: {
          0: { cellWidth: 60 },
          1: { cellWidth: 120 }
      }
  });

  doc.setFont("times");
  doc.setFontSize(12);
  doc.text("Dengan ini PT Mutuagung Lestari Tbk memberikan tugas resmi kepada personel berikut untuk\nmelaksanakan tugas sesuai ruang lingkup yang ditetapkan.", 15, doc.lastAutoTable.finalY + 7);
  doc.setFont("times", "italic");
  doc.setFontSize(10);
  doc.text("This letter formally authorizes the following personnel to perform duties within the defined scope of assignment.", 15, doc.lastAutoTable.finalY + 15);

  // table
  doc.autoTable({
    startY: doc.lastAutoTable.finalY + 20,
    theme: "grid",
    styles: { fontSize: 11 },
    body: [
        ["Nama / Name", `${name}`],
        ["Peran / Role", `${profession}`],
        ["Skema / Scheme", "-"],
        ["Tahap / Stage", "-"],
        ["Kegiatan / Activity", "-"],
        ["Tanggal Penugasan / Assignment Dates", `-`],
        ["Organisasi Klien / Client organization", "-"],
        ["Alamat Lokasi / Site Location", "-"],
        ["Lingkup Spesifik / Specific scope", "-"],
    ],
    columnStyles: {
        0: { cellWidth: 60 },
        1: { cellWidth: 120 }
    }
});

  // Generate the table with auto height
  const tableHeight = doc.autoTable.previous.finalY + 10;

  doc.setFont("times", "normal");
  doc.text('Surat ini menjadi dasar penugasan resmi bagi personel yang ditunjuk.\nPersonel yang ditugaskan wajib menjaga profesionalisme, integritas, dan kerahasiaan selama menjalankan penugasan.', 14, tableHeight);

  doc.setFont("times", "italic");
  doc.setFontSize(10);
  doc.text('This letter serves as official assignment authorization.\nAssigned personnel are required to maintain professionalism, integrity, and confidentiality throughout the assignment.', 14, tableHeight + 10);

  doc.setFont("times", "normal");
  doc.setFontSize(10);
  doc.text(`Diterbitkan oleh / Issued by`, 14, tableHeight + 20);

  doc.setFont("times", "bold");
  doc.text(`: PT Mutuagung Lestari`, 60, tableHeight + 20);

  doc.setFont("times", "normal");
  doc.setFontSize(10);
  doc.text(`Tanggal / Date`, 14, tableHeight + 25);

  doc.setFont("times", "normal");
  doc.text(`: ${convertTZ(approvals.updated_at ? approvals.updated_at : new Date())}`, 60, tableHeight + 25);

  doc.setFont("times", "normal");
  doc.setFontSize(10);
  doc.text(`Tanda tanggan / Signature`, 14, tableHeight + 30);

  const qr = `https://api.qrserver.com/v1/create-qr-code/?size=300x300&data=${process.env.REACT_APP_PUBLIC_URL}/assignment/detail/${scheduleId}`; 
    const qrWidth = 30;
    const qrHeight = 30;
    const qrx = 60;
    const qry = tableHeight + 30;
    doc.addImage(qr, 'JPEG', qrx, qry, qrWidth, qrHeight);

  doc.setFont("times", "normal");
  doc.setFontSize(10);
  doc.text(`Nama / Name`, 14, tableHeight + 65);

  doc.setFont("times", "bold");
  doc.text(`: LUCIA DEVI ANDRIANI`, 60, tableHeight + 65);

  doc.setFont("times", "normal");
  doc.setFontSize(10);
  doc.text(`Jabatan / Title`, 14, tableHeight + 70);

  doc.setFont("times", "normal");
  doc.text(`: Vice President`, 60, tableHeight + 70);

  // Lampiran
  const tableHead = ['Tanggal', 'Kegiatan', 'Nama Perusahaan/Instansi', 'Lokasi / Alamat']
  const fieldHead = ['formatted_date', 'title', 'destination', 'description'];
  const tableData = activity.map(item => fieldHead.map(key => item[key]));

  doc.autoTable({
      startY: tableHeight + 70,
      head: [tableHead],
      body: tableData,
      margin: { top: 20, bottom: 50 },
      styles: { overflow: 'linebreak' },
      headStyles: { fillColor: [0, 0, 0] },
      columnStyles: { 0: { cellWidth: 30 }, 1: { cellWidth: 40 }, 2: { cellWidth: 'auto' }, 3: { cellWidth: 'auto' } },
  });

  const pdfData = doc.output('dataurl');
  const [pdf, setPdf] = useState(pdfData);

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
              <Grid item xs={12} md={2}>

              </Grid>
              <Grid item xs={12} md={8}>
                <Card>
                    <ArgonBox pt={3} px={2}>
                        {pdfData && (
                                  <iframe
                                    src={pdfData}
                                    title="PDF Preview"
                                    width="100%"
                                    height="780px"
                                  />
                                )}
                    </ArgonBox>
                </Card>
              </Grid>
              <Grid item xs={12} md={2}>

              </Grid>
            </Grid>
          </ArgonBox>
      </DashboardLayout>
  );
}

export default Preview;
