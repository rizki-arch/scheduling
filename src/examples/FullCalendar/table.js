import React, { useEffect, useState } from 'react';
import { useNavigate } from "react-router-dom";
import Button from '@mui/material/Button';
import ArgonTypography from "components/ArgonTypography";
import PropTypes from "prop-types";
import Box from '@mui/material/Box';
import { DataGrid, GridToolbar, GridActionsCellItem } from '@mui/x-data-grid';
import DisplaySettingsIcon from '@mui/icons-material/DisplaySettings';
import { setScheduling } from 'redux/scheduling/scheduling';
import { useDispatch } from 'react-redux';

function Table({ lists, loadFullSchedule, year }) {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const [loading, setLoading] = useState(false);
  const columns = [
        { field: 'activity', type: '', headerName: 'Title', flex: 1 },
        { field: 'destination', type: '', headerName: 'Destination', flex: 1 },
        { field: 'date', type: '', headerName: 'Plan Date', 
          flex: 1,
          valueFormatter: (params) => {
              if (!params.value) return '-';
              const date = new Date(params.value);
              return date.toLocaleDateString('id-ID', {
                year: 'numeric',
                month: 'long',
                day: 'numeric'
              });
          }
        },
        { field: 'status', type: '', headerName: 'Status', flex: 1 },
        { field: 'id', type: 'actions', headerName: 'Action', flex: 1,
            getActions: (params) => {
              return [
                  <Button
                    variant="outlined"
                    onClick={() => handleDetailSchedule(params.id)}
                    size="small"
                  >
                    <ArgonTypography variant="button">Detail</ArgonTypography>
                  </Button>
                ];
            }
          }
      ];
  
      const handleDetailSchedule = (id) => {
        dispatch(setScheduling(id));
        navigate(`/scheduled/add/${id}`)
      };

    return (
        <React.Fragment>
            <Box sx={{ height: { xs: '100%', md: '100%' }, width: '100%' }}>
                <DataGrid
                    rows={lists}
                    columns={columns}
                    editMode="row"
                    slots={{
                        toolbar: GridToolbar,
                    }}
                    loading={loading}

                    pagination
                    paginationMode="client"
                    pageSizeOptions={[5, 10, 25, 50]}

                    initialState={{
                        pagination: {
                          paginationModel: {
                            pageSize: 10,
                            page: 0,
                          },
                        },

                        columns: {
                          columnVisibilityModel: {
                            status: false,
                          },
                        },
                    }}

                    sx={{ 
                        width: '100%', 
                        height: '100%' ,
                        '& .MuiDataGrid-virtualScroller': {
                            minHeight: 200,
                        }
                    }}
                />
            </Box>
        </React.Fragment>
    )
}

Table.propTypes = {
    lists: PropTypes.array.isRequired,
    loadFullSchedule: PropTypes.func.isRequired,
    year: PropTypes.any
};

export default Table;