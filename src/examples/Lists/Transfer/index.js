import React, { useEffect, useState } from 'react';
import { useSelector, useDispatch } from 'react-redux';
import PropTypes from 'prop-types';
import Grid from '@mui/material/Grid';
import List from '@mui/material/List';
import Card from '@mui/material/Card';
import CardHeader from '@mui/material/CardHeader';
import ListItem from '@mui/material/ListItem';
import ListItemButton from '@mui/material/ListItemButton';
import ListItemText from '@mui/material/ListItemText';
import ListItemIcon from '@mui/material/ListItemIcon';
import ListItemAvatar from '@mui/material/ListItemAvatar';
import Avatar from '@mui/material/Avatar';
import Checkbox from '@mui/material/Checkbox';
import Button from '@mui/material/Button';
import Divider from '@mui/material/Divider';
import Typography from '@mui/material/Typography';
import Chip from '@mui/material/Chip';

import UserService from "utils/keycloak";

import { asyncPopulateInventory } from 'redux/inventory/action'
import { asyncAddSchedulingActivity, asyncAddSchedulingObject, asyncGetObject } from 'redux/scheduling/action'

// const toolsReady = [
//     {
//         "id": "ctg-u37TaZ0HbZr0lDgb37XA9",
//         "name": "Bad Side Monitor",
//         "images": "https://dev-resource-mutuapps-com.sgp1.digitaloceanspaces.com/2024-07-26T01%3A27%3A16.303Z-Screenshot%20from%202024-07-26%2008-20-03.png",
//         "merk": "Minre",     
//         "status": "Available",  
//         "responsible_name": "Meranti",
//         "series": "123",
//         "location": "Kantor Pusat"
//     },
// ];

function SelectAllTransferList({ schedulingId, checkAll, activity }) {
  const dispatch = useDispatch();

  const [inventory, setInventory] = React.useState([]);
  const [toolsReady, setToolsReady] = React.useState([]);

  useEffect(() => {
    const fetchData = async () => {
      let tool = await asyncPopulateInventory();
      setInventory(tool);
    };
  
    fetchData();
  }, []);

  const [inventoryReady, setInventoryReady] = React.useState([]);

  useEffect(() => {
    const data2Ids = new Set(toolsReady.map((item) => item.id));
    setInventoryReady(inventory.filter((item) => !data2Ids.has(item.id)));
  }, [inventory]);
  
  const [left, setLeft] = React.useState(inventoryReady);
  const [right, setRight] = React.useState(toolsReady);
  const [checked, setChecked] = React.useState([]);

  useEffect(() => {
    setLeft(inventoryReady);
  }, [inventoryReady]);

  useEffect(() => {
    const fetchObject = async () => {
      const object = await asyncGetObject(schedulingId);
      const result = await activity.filter(item1 =>
        checkAll.some(item2 => item2.id === item1.id)
      );

      const obj = await object.filter(item1 =>
        result.some(item2 => new Date(item2.activity_date).toISOString().split('T')[0] === new Date(item1.start_date_time).toISOString().split('T')[0])
      );

      const objInv = left.filter(item1 =>
        obj.some(item2 => item2.key_param === item1.id)
      );

      setToolsReady(objInv)
      setRight(objInv)
    };
  
    fetchObject();
  }, [left]);

  const not = (a, b) => a.filter((value) => !b.includes(value));
  const intersection = (a, b) => a.filter((value) => b.includes(value));

  const leftChecked = intersection(checked, left.map((item) => item.id));
  const rightChecked = intersection(checked, right.map((item) => item.id));

  const handleToggle = (id) => () => {
    const currentIndex = checked.indexOf(id);
    const newChecked = [...checked];

    if (currentIndex === -1) {
      newChecked.push(id);
    } else {
      newChecked.splice(currentIndex, 1);
    }

    setChecked(newChecked);
  };

  const handleCheckedRight = async() => {
 
    const result = activity.filter(item1 =>
      checkAll.some(item2 => item2.id === item1.id)
    );

    for (const obj of result) {
      const data = {
        id_schedule: schedulingId,
        start_date_time: new Date(obj.activity_date).toISOString(),
        end_date_time: obj.activity_date,
        created_at: new Date(),
        created_id: UserService.getUsername().name,
      };
  
      const activity_id = await asyncAddSchedulingActivity(data);

      for (const row of leftChecked) {
        await asyncAddSchedulingObject({
          actual_activity_id: activity_id,
          key_param: row,
          schedule_id: schedulingId,
          status: 'scheduled',
          created_at: new Date(),
          created_id: UserService.getUsername().name,
        });
      }
    }

    const movedItems = left.filter((item) => leftChecked.includes(item.id));
    setRight(right.concat(movedItems));
    // setLeft(not(left, movedItems));
    // setChecked(not(checked, leftChecked));
  };

  const handleCheckedLeft = () => {
    const movedItems = right.filter((item) => rightChecked.includes(item.id));
    setLeft(left.concat(movedItems));
    setRight(not(right, movedItems));
    setChecked(not(checked, rightChecked));
  };

  const customList = (title, items) => (
    <Card>
      <CardHeader
        sx={{ px: 2, py: 1 }}
        title={title}
        subheader="selected"
      />
      <Divider />
      <List
        sx={{
          minWidth: 600,
          maxHeight: 500,
          bgcolor: 'background.paper',
          overflow: 'auto',
        }}
        dense
        component="div"
        role="list"
      >
        {items.map((rows, index) => {
          const labelId = `transfer-list-all-item-label`;

          return (
            <ListItemButton
              key={rows.id}
              role="listitem"
              onClick={handleToggle(rows.id)}
            >
              <ListItemIcon>
                <Checkbox
                  checked={checked.includes(rows.id)}
                  tabIndex={-1}
                  disableRipple
                  inputProps={{
                    'aria-labelledby': labelId,
                  }}
                />
              </ListItemIcon>
              <ListItem alignItems="flex-start"
                secondaryAction={
                    <Chip label={rows.responsible_name} color="success" variant="outlined" />
                }
              >
                <ListItemAvatar>
                    <Avatar src={rows.images} />
                </ListItemAvatar>
                <ListItemText
                primary={rows.name}
                secondary={
                    <React.Fragment>
                    <Typography
                        component="span"
                        variant="body2"
                        sx={{ color: 'text.primary', display: 'inline' }}
                    >
                        {rows.merk}{`(${rows.series})`}
                    </Typography>
                    {` — ${rows.location}`}
                    </React.Fragment>
                }
                />
              </ListItem>
              <Divider variant="inset" component="li" />
            </ListItemButton>
          );
        })}
      </List>
    </Card>
  );

  return (
    <Grid
      container
      spacing={2}
      sx={{ justifyContent: 'center', alignItems: 'center' }}
    >
      <Grid item>{customList('Choices', left)}</Grid>
        <Grid item>
            <Grid container direction="column" sx={{ alignItems: 'center' }}>
                <Button
                    sx={{ my: 0.5 }}
                    variant="outlined"
                    size="small"
                    onClick={handleCheckedRight}
                    disabled={leftChecked.length === 0}
                    aria-label="move selected right"
                >
                    &gt;
                </Button>
                {/* <Button
                    sx={{ my: 0.5 }}
                    variant="outlined"
                    size="small"
                    onClick={handleCheckedLeft}
                    disabled={rightChecked.length === 0}
                    aria-label="move selected left"
                >
                    &lt;
                </Button> */}
            </Grid>
        </Grid>
      <Grid item>{customList('Chosen', right)}</Grid>
    </Grid>
  );
}

SelectAllTransferList.propTypes = {
  schedulingId: PropTypes.string
};

export default SelectAllTransferList;