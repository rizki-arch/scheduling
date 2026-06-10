const mockAPI = (() => {
  let services = getServicesFromStorage() || [
      {
                  "id_product_service": "1",
                  "id_services": "1",
                  "name": "V-Legal",
                  "description": "V-Legal",
                  "created_at": "2018-03-31 14:08:31",
                  "updated_at": null,
                  "deleted_at": null
              },
              {
                  "id_product_service": "2",
                  "id_services": "1",
                  "name": "VLK-I",
                  "description": "Verifikasi Legalitas Kayu di Industri",
                  "created_at": "2018-03-31 14:08:31",
                  "updated_at": null,
                  "deleted_at": null
              },
              {
                  "id_product_service": "3",
                  "id_services": "1",
                  "name": "JAS",
                  "description": "Japan Agriculture Standart",
                  "created_at": "2018-03-31 14:08:31",
                  "updated_at": null,
                  "deleted_at": null
              },
              {
                  "id_product_service": "4",
                  "id_services": "1",
                  "name": "CE-MARKING",
                  "description": "CE Marking",
                  "created_at": "2018-03-31 14:08:31",
                  "updated_at": null,
                  "deleted_at": null
              },
              {
                  "id_product_service": "5",
                  "id_services": "1",
                  "name": "CARB",
                  "description": "California Air Resources Board",
                  "created_at": "2018-03-31 14:08:32",
                  "updated_at": null,
                  "deleted_at": null
              },
              {
                  "id_product_service": "6",
                  "id_services": "1",
                  "name": "COC-LEI",
                  "description": "Chain Of Custody-LEI",
                  "created_at": "2018-03-31 14:08:32",
                  "updated_at": null,
                  "deleted_at": null
              },
              {
                  "id_product_service": "7",
                  "id_services": "1",
                  "name": "ISPO",
                  "description": "Indonesian Sustainable Palm Oil System",
                  "created_at": "2018-03-31 14:08:32",
                  "updated_at": null,
                  "deleted_at": null
              },
              {
                  "id_product_service": "8",
                  "id_services": "1",
                  "name": "RSPO",
                  "description": "Roundtable on Sustainable Palm Oil",
                  "created_at": "2018-03-31 14:08:32",
                  "updated_at": null,
                  "deleted_at": null
              },
              {
                  "id_product_service": "9",
                  "id_services": "1",
                  "name": "VLK-H",
                  "description": "Verifikasi Legalitas Kayu di Hutan",
                  "created_at": "2018-03-31 14:08:32",
                  "updated_at": null,
                  "deleted_at": null
              },
              {
                  "id_product_service": "10",
                  "id_services": "1",
                  "name": "PHPL",
                  "description": "Pengelolaan Hutan Produksi Lestari",
                  "created_at": "2018-03-31 14:08:32",
                  "updated_at": null,
                  "deleted_at": null
              },
              {
                  "id_product_service": "11",
                  "id_services": "1",
                  "name": "ISO 9001",
                  "description": "Quality Management System",
                  "created_at": "2018-03-31 14:08:32",
                  "updated_at": null,
                  "deleted_at": null
              },
              {
                  "id_product_service": "12",
                  "id_services": "1",
                  "name": "ISO 14001",
                  "description": "Environment Management System ",
                  "created_at": "2018-03-31 14:08:32",
                  "updated_at": null,
                  "deleted_at": null
              },
              {
                  "id_product_service": "13",
                  "id_services": "1",
                  "name": "ISO 22000",
                  "description": "Food Safety Management System",
                  "created_at": "2018-03-31 14:08:32",
                  "updated_at": null,
                  "deleted_at": null
              },
              {
                  "id_product_service": "14",
                  "id_services": "1",
                  "name": "HACCP",
                  "description": "<p>\r\n\tHazard analysis critical control point</p>\r\n",
                  "created_at": "2018-03-31 14:08:33",
                  "updated_at": null,
                  "deleted_at": null
              },
              {
                  "id_product_service": "15",
                  "id_services": "1",
                  "name": "SJV",
                  "description": "Sistem Jaminan Varietas",
                  "created_at": "2018-03-31 14:08:33",
                  "updated_at": null,
                  "deleted_at": null
              },
              {
                  "id_product_service": "16",
                  "id_services": "1",
                  "name": "ORG",
                  "description": "Organik",
                  "created_at": "2018-03-31 14:08:33",
                  "updated_at": null,
                  "deleted_at": null
              },
              {
                  "id_product_service": "17",
                  "id_services": "1",
                  "name": "ECO",
                  "description": "Ecolabel",
                  "created_at": "2018-03-31 14:08:33",
                  "updated_at": null,
                  "deleted_at": null
              },
              {
                  "id_product_service": "18",
                  "id_services": "1",
                  "name": "LSU",
                  "description": "Lembaga Sertifikasi Usaha Hotel",
                  "created_at": "2018-03-31 14:08:33",
                  "updated_at": null,
                  "deleted_at": null
              },
              {
                  "id_product_service": "19",
                  "id_services": "1",
                  "name": "SFM-FSC",
                  "description": "SFM-FSC",
                  "created_at": "2018-03-31 14:08:33",
                  "updated_at": null,
                  "deleted_at": null
              },
              {
                  "id_product_service": "20",
                  "id_services": "1",
                  "name": "OHSAS",
                  "description": "OHSAS 18001",
                  "created_at": "2018-03-31 14:08:33",
                  "updated_at": null,
                  "deleted_at": null
              },
              {
                  "id_product_service": "21",
                  "id_services": "1",
                  "name": "SMK3",
                  "description": "Sistem Manajemen K3",
                  "created_at": "2018-03-31 14:08:33",
                  "updated_at": null,
                  "deleted_at": null
              },
              {
                  "id_product_service": "22",
                  "id_services": "1",
                  "name": "ISCC",
                  "description": "International Sustainability And Carbon Certification",
                  "created_at": "2018-03-31 14:08:33",
                  "updated_at": null,
                  "deleted_at": null
              },
              {
                  "id_product_service": "23",
                  "id_services": "1",
                  "name": "GHG",
                  "description": "Greenhouse Gas",
                  "created_at": "2018-03-31 14:08:34",
                  "updated_at": null,
                  "deleted_at": null
              },
              {
                  "id_product_service": "24",
                  "id_services": "1",
                  "name": "PHBML",
                  "description": "Pengelolaan Hutan Berbasis Masyarakat Lestari",
                  "created_at": "2018-03-31 14:08:34",
                  "updated_at": null,
                  "deleted_at": null
              },
              {
                  "id_product_service": "25",
                  "id_services": "1",
                  "name": "PHTL",
                  "description": "Pengelolaan Hutan Tanaman Lestari",
                  "created_at": "2018-03-31 14:08:34",
                  "updated_at": null,
                  "deleted_at": null
              },
              {
                  "id_product_service": "26",
                  "id_services": "1",
                  "name": "COC-FSC",
                  "description": "Chain Of Custody-FSC",
                  "created_at": "2018-03-31 14:08:34",
                  "updated_at": null,
                  "deleted_at": null
              },
              {
                  "id_product_service": "27",
                  "id_services": "1",
                  "name": "SCCS",
                  "description": "SCCS",
                  "created_at": "2018-03-31 14:08:34",
                  "updated_at": null,
                  "deleted_at": null
              },
              {
                  "id_product_service": "28",
                  "id_services": "1",
                  "name": "GREEN",
                  "description": "Industri Hijau",
                  "created_at": "2018-03-31 14:08:34",
                  "updated_at": null,
                  "deleted_at": null
              },
              {
                  "id_product_service": "29",
                  "id_services": "1",
                  "name": "Q-Mark",
                  "description": "Q-Mark",
                  "created_at": "2018-03-31 14:08:34",
                  "updated_at": null,
                  "deleted_at": null
              },
              {
                  "id_product_service": "30",
                  "id_services": "1",
                  "name": "EPA TSCA TITLE VI",
                  "description": "US EPA",
                  "created_at": "2018-03-31 14:08:34",
                  "updated_at": null,
                  "deleted_at": null
              },
              {
                  "id_product_service": "31",
                  "id_services": "1",
                  "name": "COC-PEFC",
                  "description": "COC-PEFC",
                  "created_at": "2018-03-31 14:08:35",
                  "updated_at": null,
                  "deleted_at": null
              },
              {
                  "id_product_service": "32",
                  "id_services": "1",
                  "name": "PHHBKL",
                  "description": "Pengelolaan Hasil Hutan Bukan Kayu Lestari",
                  "created_at": "2018-03-31 14:08:35",
                  "updated_at": null,
                  "deleted_at": null
              },
              {
                  "id_product_service": "33",
                  "id_services": "1",
                  "name": "MSPO",
                  "description": "Malaysia Sustainability Palm Oil",
                  "created_at": "2018-03-31 14:08:35",
                  "updated_at": null,
                  "deleted_at": null
              },
              {
                  "id_product_service": "34",
                  "id_services": "1",
                  "name": "ISO 37001",
                  "description": "ISO 37001:2016",
                  "created_at": "2018-03-31 14:08:35",
                  "updated_at": "2018-05-25 02:36:12",
                  "deleted_at": null
              },
              {
                  "id_product_service": "36",
                  "id_services": "1",
                  "name": "HACCP UKM",
                  "description": "Hazard analysis critical control point for Usaha Kecil Menengah",
                  "created_at": "2018-04-02 12:18:19",
                  "updated_at": null,
                  "deleted_at": null
              },
              {
                  "id_product_service": "50",
                  "id_services": "1",
                  "name": "BPW",
                  "description": "-",
                  "created_at": "2018-10-23 06:32:32",
                  "updated_at": null,
                  "deleted_at": null
              },
              {
                  "id_product_service": "51",
                  "id_services": "2",
                  "name": "Kalibrasi - Bidang Dimensi",
                  "description": "Pengujian Alat bidang dimensi",
                  "created_at": "2018-11-16 01:29:31",
                  "updated_at": "2018-11-16 01:32:44",
                  "deleted_at": null
              },
              {
                  "id_product_service": "52",
                  "id_services": "2",
                  "name": "Kalibrasi - Bidang Massa",
                  "description": "Kalibrasi - Bidang Massa",
                  "created_at": "2018-11-16 02:01:14",
                  "updated_at": null,
                  "deleted_at": null
              },
              {
                  "id_product_service": "53",
                  "id_services": "2",
                  "name": "LAB WOOD",
                  "description": "Laboratorium Forest Product",
                  "created_at": "2019-01-11 01:33:46",
                  "updated_at": null,
                  "deleted_at": null
              },
              {
                  "id_product_service": "54",
                  "id_services": "2",
                  "name": "LAB ENV - Environment",
                  "description": "Laboratorium Lingkungan",
                  "created_at": "2019-01-11 01:35:04",
                  "updated_at": "2019-01-11 01:35:39",
                  "deleted_at": null
              },
              {
                  "id_product_service": "57",
                  "id_services": "3",
                  "name": "Inspeksi Komoditas Sawit dan Turunannya",
                  "description": "Inspeksi Komoditas Sawit dan Turunannya",
                  "created_at": "2019-05-09 04:13:06",
                  "updated_at": null,
                  "deleted_at": null
              },
              {
                  "id_product_service": "59",
                  "id_services": "1",
                  "name": "ISO 27001",
                  "description": "Sistem Manajement Keamanan Informasi",
                  "created_at": "2019-09-30 09:13:50",
                  "updated_at": null,
                  "deleted_at": null
              },
              {
                  "id_product_service": "60",
                  "id_services": "1",
                  "name": "LSUP",
                  "description": "Lembaga Sertifikasi Usaha Pariwisata",
                  "created_at": "2019-10-02 02:43:18",
                  "updated_at": null,
                  "deleted_at": null
              },
              {
                  "id_product_service": "61",
                  "id_services": "1",
                  "name": "GMP",
                  "description": "-",
                  "created_at": "2021-01-22 07:55:11",
                  "updated_at": null,
                  "deleted_at": null
              },
              {
                  "id_product_service": "62",
                  "id_services": "3",
                  "name": "ookk",
                  "description": "yeyeyeyeyye",
                  "created_at": "2022-07-26 09:28:58",
                  "updated_at": null,
                  "deleted_at": null
              }
  ];

  let activity = getActivityFromStorage() || [
      {
                  "package_name": " coba di stage by mere",
                  "id_app_form": "1281",
                  "customer_name": "Intiguna Primatama",
                  "level": "Contract",
                  "status": "Contract Successfull / Read For Operation",
                  "creator": "RIZKI ANANTA PUTRA NASUTION",
                  "sales": "RIZKI ANANTA PUTRA NASUTION",
                  "id_product_service": "7",
                  "name": "ISPO",
                  "created_at": "2019-08-20 02:53:08",
                  "role": "USER"
              },
              {
                  "package_name": "0001",
                  "id_app_form": "1450",
                  "customer_name": "PT. PETROLAB SERVICES",
                  "level": "Contract",
                  "status": "Contract Successfull / Read For Operation",
                  "creator": "RIZKI ANANTA PUTRA NASUTION",
                  "sales": "RIZKI ANANTA PUTRA NASUTION",
                  "id_product_service": "1",
                  "name": "V-Legal",
                  "created_at": "2020-06-09 09:23:24",
                  "role": "USER"
              },
              {
                  "package_name": "001/CHEM/I/2020",
                  "id_app_form": "1354",
                  "customer_name": "PERMATA ACADIA",
                  "level": "Contract",
                  "status": "Contract Successfull / Read For Operation",
                  "creator": "RIZKI ANANTA PUTRA NASUTION",
                  "sales": "RIZKI ANANTA PUTRA NASUTION",
                  "id_product_service": "55",
                  "name": null,
                  "created_at": "2020-01-22 09:52:02",
                  "role": "USER"
              },
              {
                  "package_name": "001/vi/19",
                  "id_app_form": "1327",
                  "customer_name": "Panca Wana Indonesia",
                  "level": "Application Form",
                  "status": "Received Document By Mal",
                  "creator": "RIZKI ANANTA PUTRA NASUTION",
                  "sales": "RIZKI ANANTA PUTRA NASUTION",
                  "id_product_service": "57",
                  "name": "Inspeksi Komoditas Sawit dan Turunannya",
                  "created_at": "2019-11-12 08:07:23",
                  "role": "USER"
              },
              {
                  "package_name": "00123/X/2019",
                  "id_app_form": "1296",
                  "customer_name": "Profilindah Kharisma",
                  "level": "Contract",
                  "status": "Contract Successfull / Read For Operation",
                  "creator": "RIZKI ANANTA PUTRA NASUTION",
                  "sales": "RIZKI ANANTA PUTRA NASUTION",
                  "id_product_service": "52",
                  "name": "Kalibrasi - Bidang Massa",
                  "created_at": "2019-09-02 03:56:06",
                  "role": "USER"
              },
              {
                  "package_name": "002/FOOD/I/2020",
                  "id_app_form": "1355",
                  "customer_name": "PT. MUTUAGUNG LESTARI (PEKANBARU)",
                  "level": "Contract",
                  "status": "Contract Successfull / Read For Operation",
                  "creator": "RIZKI ANANTA PUTRA NASUTION",
                  "sales": "RIZKI ANANTA PUTRA NASUTION",
                  "id_product_service": "55",
                  "name": null,
                  "created_at": "2020-01-24 02:33:26",
                  "role": "USER"
              },
              {
                  "package_name": "0047/CHEM/I/2020",
                  "id_app_form": "1358",
                  "customer_name": "PT. SENTOSA AGRI PRIMA",
                  "level": "Contract",
                  "status": "Contract Successfull / Read For Operation",
                  "creator": "RIZKI ANANTA PUTRA NASUTION",
                  "sales": "RIZKI ANANTA PUTRA NASUTION",
                  "id_product_service": "55",
                  "name": null,
                  "created_at": "2020-01-30 03:46:21",
                  "role": "USER"
              },
              {
                  "package_name": "0049/CHEM/I/20",
                  "id_app_form": "1375",
                  "customer_name": "PT. NUSANTARA SAWIT PERSADA",
                  "level": "Contract",
                  "status": "Contract Successfull / Read For Operation",
                  "creator": "RIZKI ANANTA PUTRA NASUTION",
                  "sales": "RIZKI ANANTA PUTRA NASUTION",
                  "id_product_service": "55",
                  "name": null,
                  "created_at": "2020-02-05 04:59:36",
                  "role": "USER"
              },
              {
                  "package_name": "0050/CHEM/I/20",
                  "id_app_form": "1376",
                  "customer_name": "PT. NUSANTARA SAWIT PERSADA",
                  "level": "Contract",
                  "status": "Contract Successfull / Read For Operation",
                  "creator": "RIZKI ANANTA PUTRA NASUTION",
                  "sales": "RIZKI ANANTA PUTRA NASUTION",
                  "id_product_service": "55",
                  "name": null,
                  "created_at": "2020-02-05 07:09:40",
                  "role": "USER"
              },
              {
                  "package_name": "0051/CHEM/I/20",
                  "id_app_form": "1377",
                  "customer_name": "PT. NUSANTARA SAWIT PERSADA",
                  "level": "Contract",
                  "status": "Contract Successfull / Read For Operation",
                  "creator": "RIZKI ANANTA PUTRA NASUTION",
                  "sales": "RIZKI ANANTA PUTRA NASUTION",
                  "id_product_service": "55",
                  "name": null,
                  "created_at": "2020-02-05 07:17:31",
                  "role": "USER"
              }
    ];

  let users = getUsersFromStorage() || [
    {
                "id_employee_x_product_service_x_technical_softskill": "102",
                "id_employee": "5",
                "id_product_service": "21",
                "id_technical_softskill": "1",
                "zone": "1",
                "payee": "300000",
                "id_created_at": null,
                "created_at": "2018-04-02 11:07:55",
                "id_updated_at": null,
                "updated_at": "2018-10-26 14:13:17",
                "id_deleted_at": null,
                "deleted_at": null,
                "employee_name": "ABDUL RAHMAN",
                "product_service": "SMK3",
                "technical_softskill": "Auditor"
            },
            {
                "id_employee_x_product_service_x_technical_softskill": "105",
                "id_employee": "5",
                "id_product_service": "23",
                "id_technical_softskill": "7",
                "zone": "1",
                "payee": "300000",
                "id_created_at": null,
                "created_at": "2018-04-02 11:17:58",
                "id_updated_at": null,
                "updated_at": "2018-10-26 14:12:53",
                "id_deleted_at": null,
                "deleted_at": null,
                "employee_name": "ABDUL RAHMAN",
                "product_service": "GHG",
                "technical_softskill": "Verifikator / Validator"
            },
            {
                "id_employee_x_product_service_x_technical_softskill": "269",
                "id_employee": "5",
                "id_product_service": "20",
                "id_technical_softskill": "12",
                "zone": "1",
                "payee": "300000",
                "id_created_at": null,
                "created_at": "2018-07-27 09:58:43",
                "id_updated_at": null,
                "updated_at": "2018-10-26 14:13:29",
                "id_deleted_at": null,
                "deleted_at": null,
                "employee_name": "ABDUL RAHMAN",
                "product_service": "OHSAS",
                "technical_softskill": "Calon Auditor"
            },
            {
                "id_employee_x_product_service_x_technical_softskill": "605",
                "id_employee": "5",
                "id_product_service": "48",
                "id_technical_softskill": "12",
                "zone": "1",
                "payee": "300000",
                "id_created_at": null,
                "created_at": "2019-04-26 16:04:57",
                "id_updated_at": null,
                "updated_at": null,
                "id_deleted_at": null,
                "deleted_at": null,
                "employee_name": "ABDUL RAHMAN",
                "product_service": null,
                "technical_softskill": "Calon Auditor"
            },
            {
                "id_employee_x_product_service_x_technical_softskill": "638",
                "id_employee": "5",
                "id_product_service": "49",
                "id_technical_softskill": "2",
                "zone": "1",
                "payee": "0",
                "id_created_at": null,
                "created_at": "2019-06-18 13:36:00",
                "id_updated_at": null,
                "updated_at": null,
                "id_deleted_at": null,
                "deleted_at": null,
                "employee_name": "ABDUL RAHMAN",
                "product_service": null,
                "technical_softskill": "Lead Auditor"
            },
            {
                "id_employee_x_product_service_x_technical_softskill": "639",
                "id_employee": "5",
                "id_product_service": "50",
                "id_technical_softskill": "2",
                "zone": "1",
                "payee": "0",
                "id_created_at": null,
                "created_at": "2019-06-18 13:36:17",
                "id_updated_at": null,
                "updated_at": null,
                "id_deleted_at": null,
                "deleted_at": null,
                "employee_name": "ABDUL RAHMAN",
                "product_service": "BPW",
                "technical_softskill": "Lead Auditor"
            },
            {
                "id_employee_x_product_service_x_technical_softskill": "676",
                "id_employee": "5",
                "id_product_service": "44",
                "id_technical_softskill": "7",
                "zone": "1",
                "payee": "300000",
                "id_created_at": null,
                "created_at": "2019-08-05 11:24:55",
                "id_updated_at": null,
                "updated_at": null,
                "id_deleted_at": null,
                "deleted_at": null,
                "employee_name": "ABDUL RAHMAN",
                "product_service": null,
                "technical_softskill": "Verifikator / Validator"
            },
            {
                "id_employee_x_product_service_x_technical_softskill": "385",
                "id_employee": "6",
                "id_product_service": "30",
                "id_technical_softskill": "1",
                "zone": "1",
                "payee": "0",
                "id_created_at": null,
                "created_at": "2018-07-31 15:57:42",
                "id_updated_at": null,
                "updated_at": "2018-07-31 16:09:16",
                "id_deleted_at": null,
                "deleted_at": null,
                "employee_name": "ABDUL SYAIFUDIN",
                "product_service": "EPA TSCA TITLE VI",
                "technical_softskill": "Auditor"
            },
            {
                "id_employee_x_product_service_x_technical_softskill": "38",
                "id_employee": "10",
                "id_product_service": "2",
                "id_technical_softskill": "2",
                "zone": "1",
                "payee": "300000",
                "id_created_at": null,
                "created_at": "2018-04-02 10:21:19",
                "id_updated_at": null,
                "updated_at": "2018-07-27 15:16:05",
                "id_deleted_at": null,
                "deleted_at": null,
                "employee_name": "ADHITYA TISNA PRIMASUKMA",
                "product_service": "VLK-I",
                "technical_softskill": "Lead Auditor"
            },
            {
                "id_employee_x_product_service_x_technical_softskill": "823",
                "id_employee": "10",
                "id_product_service": "26",
                "id_technical_softskill": "12",
                "zone": "1",
                "payee": "300000",
                "id_created_at": "42",
                "created_at": "2020-08-04 06:34:37",
                "id_updated_at": null,
                "updated_at": null,
                "id_deleted_at": null,
                "deleted_at": null,
                "employee_name": "ADHITYA TISNA PRIMASUKMA",
                "product_service": "COC-FSC",
                "technical_softskill": "Calon Auditor"
            }
  ];

  let schedule = getScheduleFromStorage() || [
      {
        id: 'todo-1664268511621',
        title: 'Sampling',
        date: '2022-12-23',
        status: 'schedule',
        destination: 'Intiguna Primatama',
        period: '1',
        color: 'green'
      },
      {
          id: 'todo-1664268511621',
          title: 'Audit',
          date: '2022-12-23',
          status: 'plan',
          destination: 'PT. SENTOSA AGRI PRIMA',
          period: '1',
          color: 'yellow'
        },
      {
        id: 'todo-1664268511621',
        title: 'Audit',
        date: '2022-12-06',
        status: 'schedule',
        destination: 'PT. NUSANTARA SAWIT PERSADA',
        period: '3',
        color: 'green'
      },
      {
                id: 'todo-1664268511621',
                title: 'Inspeksi',
                date: '2022-12-10',
                status: 'confirm',
                destination: 'Inspeksi Komoditas Sawit dan Turunannya',
                period: '1',
                                   color: 'blue'
              },
            {
              id: 'todo-1664268511621',
              title: 'Sampling',
              date: '2022-12-17',
              status: 'plan',
              destination: 'PT. MUTUAGUNG LESTARI (PEKANBARU)',
              period: '1',
                                 color: 'yellow'
            },
    ];

  let scheduleNew = getScheduleFromStorage() || [ ];

  let plan = getPlanFromStorage() || [
    {
        id: 'todo-1664268511621',
        title: 'Sampling',
        date: '2022-12-23',
        status: 'schedule',
        destination: 'Intiguna Primatama',
        period: '1',
        color: 'green'
    }];


    function getPlanFromStorage() {
        const plan = localStorage.getItem('plan');
  
        if (!plan) {
          return null;
        }
  
        return JSON.parse(plan);
    }

  function getServicesFromStorage() {
      const services = localStorage.getItem('services');

      if (!services) {
        return null;
      }

      return JSON.parse(services);
  }

  function getActivityFromStorage() {
        const activity = localStorage.getItem('activity');

        if (!activity) {
          return null;
        }

        return JSON.parse(activity);
    }

    function getUsersFromStorage() {
            const users = localStorage.getItem('users');

            if (!users) {
              return null;
            }

            return JSON.parse(users);
        }

    function getScheduleFromStorage() {
        const schedule = localStorage.getItem('schedule');

        if (!schedule) {
          return null;
        }

        return JSON.parse(schedule);
    }

  function mockRequest(action) {
    return new Promise((resolve) => {
      setTimeout(() => {
        resolve(action());
      }, 1000);
    });
  }

  function getPlan() {
    return mockRequest(() => {
      return JSON.parse(JSON.stringify(plan));
    });
  }

  function saveScheduleToStorage() {
    localStorage.setItem('scheduleNew', JSON.stringify(scheduleNew));
  }

  function createSchedule({title, destination, planDate, period, status , created_id}) {
      return mockRequest(() => {
        const newSchedule = {
          id: `schedule-${+new Date()}`,
          title,
          destination,
          plan_data: planDate,
          period,
          status,
          created_id
        };

        scheduleNew = [...scheduleNew, newSchedule];

        saveScheduleToStorage();

        return newSchedule;
      });
    }

  function getUsers() {
      return mockRequest(() => {
        return JSON.parse(JSON.stringify(users));
      });
    }

  function getServices() {
        return mockRequest(() => {
          return JSON.parse(JSON.stringify(services));
        });
      }

  function getActivity() {
    return mockRequest(() => {
      return JSON.parse(JSON.stringify(activity));
    });
  }

  function getSchedule() {
    return mockRequest(() => {
      return JSON.parse(JSON.stringify(schedule));
    });
  }

  return {
    getServices,
    getActivity,
    getUsers,
    getSchedule,
    getPlan,
    createSchedule
  };
})();

export default mockAPI;
