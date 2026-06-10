import UsersActions from './usersActions'
import GroupInfo from './groupInfo'
import Status from './status'

const authorsTableData = {
  columns: [
    { field: "name", "headerName": "Name", hide: "true", width: 250 },
    { field: "email", "headerName": "Email", hide: "true", flex: 1 },
    { field: "profession", "headerName": "Profession", hide: "true", flex: 1 },
    { field: "status", "headerName": "Status", hide: "true", flex: 1, 
      renderCell: (params) => (
        <Status {...{ params }} />
      ),
    },
    { field: "groups_level_id", "headerName": "Group", hide: "true", flex: 1,  
      renderCell: (params) => (
        <GroupInfo {...{ params }} />
      ),
    },
    { field: "id", "headerName": "Action", type: "actions", flex: 1,
      renderCell: (params) => (
        <UsersActions {...{ params }} />
      ),
    },
  ],
};

export default authorsTableData;
