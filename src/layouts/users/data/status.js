import React, { useEffect, useState } from 'react';
import { Box, Fab } from '@mui/material';
import ArgonTypography from "components/ArgonTypography";

const Status = ({ params }) => {
  const [isStatus, setIsStatus] = React.useState('');
  useEffect(() => {
    if (params.row.status) {
        setIsStatus('Internal');
    } else {
        setIsStatus('External');
    }
  }, [params.row.status]);

  return (
    <Box
      sx={{
        m: 1,
        position: 'relative',
      }}
    >
      { isStatus }
    </Box>
  );
};

export default Status;