import api from 'utils/api';
import UserService from "utils/keycloak";

const ActionType = {
  RECEIVE_USERS: 'RECEIVE_USERS',
  RECEIVE_EMPLOYEE: 'RECEIVE_EMPLOYEE',
  ADD_USERS: 'ADD_USERS',
  UPDATE_USERS: 'UPDATE_USERS',
  RECEIVE_USER: 'RECEIVE_USER',
  ADD_USERS_BATCH: 'ADD_USERS_BATCH'
};

function receiveUsersAction(users) {
  return {
    type: ActionType.RECEIVE_USERS,
    payload: {
      users,
    },
  };
}

function receiveEmployeesAction(users) {
  return {
    type: ActionType.RECEIVE_EMPLOYEE,
    payload: {
      users,
    },
  };
}

function addUserActionCreator({ id }) {
  return {
    type: ActionType.ADD_USERS,
    payload: {
      id,
    },
  };
}

function updateUserAction({ id }) {
  return {
    type: ActionType.UPDATE_USERS,
    payload: {
      id,
    },
  };
}

function addUserBatchActionCreator({ status }) {
  return {
    type: ActionType.ADD_USERS_BATCH,
    payload: {
      status,
    },
  };
}

function receiveUserAction(users) {
  return {
    type: ActionType.RECEIVE_USER,
    payload: {
      users,
    },
  };
}

function asyncPopulateUsers() {
  return async (dispatch) => {
      try {
        const users = await api.getUsers()

        dispatch(receiveUsersAction(users));
      } catch (error) {
        console.log(error.message);
      }
    };
}

function asyncPopulateEmployee() {
  return async (dispatch) => {
      try {
        const users = await api.getEmployee()

        dispatch(receiveEmployeesAction(users));
      } catch (error) {
        console.log(error.message);
      }
    };
}

function asyncPopulateUser(userId) {
  return async (dispatch) => {
      try {
        const user = await api.getUser(userId)

        dispatch(receiveUserAction(user));
      } catch (error) {
        console.log(error.message);
      }
    };
}

function asyncGetUser(...params) {
  return async (dispatch) => {
      try {
        const user = await api.getUserObject(...params)

        if (user) {
          return user;
        } else {
          throw new Error('No data received');
        }  
      } catch (error) {
        console.log(error.message);
      }
    };
}

function asyncAddUser({ name, email, profession, position, group, created_id= UserService.getUsername().sub }) {
  return async (dispatch) => {
    try {
      const { id } = await api.createUser({ name, email, profession, position, group, created_id});
      dispatch(addUserActionCreator({ id }));
    } catch (error) {
      console.log(error.message);
    }
  };
}

function asyncUpdateUser(...params) {
  return async (dispatch) => {
    try {
      const { id } = await api.updateUser(...params);
      dispatch(updateUserAction({ id }));
    } catch (error) {
      console.log(error.message);
    }
  };
}

function asyncDeleteUser(idUser) {
  return async (dispatch) => {
    try {
      const { id } = await api.deleteUser(idUser);
      dispatch(updateUserAction({ id }));
    } catch (error) {
      console.log(error.message);
    }
  };
}

function asyncPopulateUserByGroup() {
  return async (dispatch) => {
      try {
        const user = await api.getUsersByGroup(UserService.getUsername().email)

        dispatch(receiveUserAction(user));
      } catch (error) {
        console.log(error.message);
      }
    };
}

function asyncAddUserBatch(arr) {
  return async (dispatch) => {
    try {
      const { status } = await api.createUserBatch(arr);
      dispatch(addUserBatchActionCreator({ status }));
    } catch (error) {
      console.log(error.message);
    }
  };
}

async function asyncGetObjUser({ email }) {  
  try {
    const user = await api.getObjUser({ email })
    return user[0]
  } catch (error) {
    console.log(error.message);
  }   
}


export {
  ActionType,
  receiveUsersAction,
  asyncPopulateUsers,
  asyncGetUser,
  asyncAddUser,
  asyncUpdateUser,
  asyncDeleteUser,
  asyncPopulateUser,
  asyncPopulateEmployee,
  asyncAddUserBatch,
  asyncPopulateUserByGroup,
  asyncGetObjUser
};