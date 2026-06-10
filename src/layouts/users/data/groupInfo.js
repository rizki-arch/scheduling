import React, { useEffect, useState } from 'react';
import { Box, Fab } from '@mui/material';
import { asyncGetObjLevel } from 'redux/groupsLevel/action'

const GroupInfo = ({ params }) => {
  const [group, setGroup] = React.useState('Not Set');
  useEffect( () => {
    async function fetchGroupsTitle() {
      if(params.row.groups_level_id){
        let data = await asyncGetObjLevel(params.row.groups_level_id)
        setGroup(data.title)
      }
    }

    fetchGroupsTitle()
  }, []);
  return (
    <Box
      sx={{
        m: 1,
        position: 'relative',
      }}
    >
      { group }
    </Box>
  );
};

export default GroupInfo;