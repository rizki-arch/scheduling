// react-router-dom components
import { Link } from "react-router-dom";

// prop-types is a library for typechecking of props
import PropTypes from "prop-types";

// @mui material components
import Card from "@mui/material/Card";
import Icon from "@mui/material/Icon";

// Dashboard components
import ArgonBox from "components/ArgonBox";
import ArgonTypography from "components/ArgonTypography";

function TeamsPanel({ title, rows }) {
  return (
    <Card>
      <ArgonBox pt={2} px={2}>
        <ArgonTypography variant="h6" fontWeight="medium" textTransform="capitalize">
          {title}
        </ArgonTypography>
      </ArgonBox>
      <ArgonBox p={2}>
        <ArgonBox component="ul" display="flex" flexDirection="column" p={0} m={0}>
          <ArgonBox
                key=''
                component="li"
                display="flex"
                justifyContent="space-between"
                alignItems="center"
                borderRadius="lg"
                py={1}
                pr={2}
                mb={1}
              >
                <ArgonBox display="flex" alignItems="center">
                  <ArgonBox
                    display="grid"
                    alignItems="center"
                    justifyContent="center"
                    bgColor="dark"
                    borderRadius="lg"
                    shadow="md"
                    color="white"
                    width="2rem"
                    height="2rem"
                    mr={2}
                    variant="gradient"
                  >
                    <Icon
                      sx={{
                        display: "grid",
                        placeItems: "center",
                      }}
                    >
                      <i className="ni ni-tag" style={{ fontSize: "14px" }} />
                    </Icon>
                  </ArgonBox>
                  <ArgonBox display="flex" flexDirection="column">
                    <ArgonTypography variant="button" color="dark" fontWeight="medium" gutterBottom>
                      Admin
                    </ArgonTypography>
                    <ArgonTypography variant="caption" color="text">
                      6 Users
                    </ArgonTypography>
                  </ArgonBox>
                </ArgonBox>
                <ArgonBox display="flex">
                  <ArgonTypography
                    component=""
                    variant="button"
                    color="dark"
                    to="/"
                    sx={{
                      lineHeight: 0,
                      transition: "all 0.2s cubic-bezier(.34,1.61,.7,1.3)",
                      p: 0.5,

                      "&:hover, &:focus": {
                        transform: "translateX(5px)",
                      },
                    }}
                  >
                    <Icon sx={{ fontWeight: "bold" }}>chevron_right</Icon>
                  </ArgonTypography>
                </ArgonBox>
              </ArgonBox>

              <ArgonBox
                    key=''
                    component="li"
                    display="flex"
                    justifyContent="space-between"
                    alignItems="center"
                    borderRadius="lg"
                    py={1}
                    pr={2}
                    mb={1}
                  >
                    <ArgonBox display="flex" alignItems="center">
                      <ArgonBox
                        display="grid"
                        alignItems="center"
                        justifyContent="center"
                        bgColor="dark"
                        borderRadius="lg"
                        shadow="md"
                        color="white"
                        width="2rem"
                        height="2rem"
                        mr={2}
                        variant="gradient"
                      >
                        <Icon
                          sx={{
                            display: "grid",
                            placeItems: "center",
                          }}
                        >
                          <i className="ni ni-tag" style={{ fontSize: "14px" }} />
                        </Icon>
                      </ArgonBox>
                      <ArgonBox display="flex" flexDirection="column">
                        <ArgonTypography variant="button" color="dark" fontWeight="medium" gutterBottom>
                          Internal
                        </ArgonTypography>
                        <ArgonTypography variant="caption" color="text">
                          57 Users
                        </ArgonTypography>
                      </ArgonBox>
                    </ArgonBox>
                    <ArgonBox display="flex">
                      <ArgonTypography
                        component=""
                        variant="button"
                        color="dark"
                        to="/"
                        sx={{
                          lineHeight: 0,
                          transition: "all 0.2s cubic-bezier(.34,1.61,.7,1.3)",
                          p: 0.5,

                          "&:hover, &:focus": {
                            transform: "translateX(5px)",
                          },
                        }}
                      >
                        <Icon sx={{ fontWeight: "bold" }}>chevron_right</Icon>
                      </ArgonTypography>
                    </ArgonBox>
                  </ArgonBox>

          <ArgonBox
              key=''
              component="li"
              display="flex"
              justifyContent="space-between"
              alignItems="center"
              borderRadius="lg"
              py={1}
              pr={2}
              mb={1}
            >
              <ArgonBox display="flex" alignItems="center">
                <ArgonBox
                  display="grid"
                  alignItems="center"
                  justifyContent="center"
                  bgColor="dark"
                  borderRadius="lg"
                  shadow="md"
                  color="white"
                  width="2rem"
                  height="2rem"
                  mr={2}
                  variant="gradient"
                >
                  <Icon
                    sx={{
                      display: "grid",
                      placeItems: "center",
                    }}
                  >
                    <i className="ni ni-tag" style={{ fontSize: "14px" }} />
                  </Icon>
                </ArgonBox>
                <ArgonBox display="flex" flexDirection="column">
                  <ArgonTypography variant="button" color="dark" fontWeight="medium" gutterBottom>
                    External
                  </ArgonTypography>
                  <ArgonTypography variant="caption" color="text">
                    456 Users
                  </ArgonTypography>
                </ArgonBox>
              </ArgonBox>
              <ArgonBox display="flex">
                <ArgonTypography
                  component=""
                  variant="button"
                  color="dark"
                  to="/"
                  sx={{
                    lineHeight: 0,
                    transition: "all 0.2s cubic-bezier(.34,1.61,.7,1.3)",
                    p: 0.5,

                    "&:hover, &:focus": {
                      transform: "translateX(5px)",
                    },
                  }}
                >
                  <Icon sx={{ fontWeight: "bold" }}>chevron_right</Icon>
                </ArgonTypography>
              </ArgonBox>
            </ArgonBox>
        </ArgonBox>
      </ArgonBox>
    </Card>
  );
}

// Typechecking props for the CategoriesList
TeamsPanel.propTypes = {
  title: PropTypes.string.isRequired,
  rows: PropTypes.arrayOf(PropTypes.object).isRequired,
};

export default TeamsPanel;