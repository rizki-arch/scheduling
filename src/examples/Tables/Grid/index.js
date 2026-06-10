import * as React from 'react';
import PropTypes from 'prop-types';
import Box from '@mui/material/Box';
import { DataGrid, GridToolbar } from '@mui/x-data-grid';

const VISIBLE_FIELDS = ['name', 'email', 'profession', 'status', 'groups_level_id', 'id'];

function Table({ column, row }) { 
    const data = {
        rows: row,
        columns: column,
        initialState: {columns: {columnVisibilityModel: {}}}
    };

    const columns = React.useMemo(
        () => data.columns.filter((column) => VISIBLE_FIELDS.includes(column.field)),
        [data.columns],
    );

    return (
        <Box sx={{ height: 748, width: 1 }}>
          <DataGrid
            {...data}
            initialState={{
              ...data.initialState,
              filter: {
                filterModel: {
                  items: [],
                  quickFilterValues: [''],
                },
              },
            }}
            disableColumnFilter
            disableColumnSelector
            disableDensitySelector
            columns={columns}
            slots={{ toolbar: GridToolbar }}
            slotProps={{
              toolbar: {
                showQuickFilter: true,
                quickFilterProps: { debounceMs: 500 },
              },
            }}
          />
        </Box>
    );
}
// Setting default values for the props of Table
Table.defaultProps = {
    column: [],
    row: [{}],
};
  
// Typechecking props for the Table
Table.propTypes = {
    column: PropTypes.arrayOf(PropTypes.object),
    row: PropTypes.arrayOf(PropTypes.object),
};
  
export default Table;