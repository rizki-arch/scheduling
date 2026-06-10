import api from '../../utils/api';
const ActionType = {
    ADD_SETTING: 'ADD_SETTING',
    RECEIVE_SETTING: 'RECEIVE_SETTING',
    UPDATE_SETTING: 'UPDATE_SETTING'
};

function addSettingActionCreator(status) {
  return {
    type: ActionType.ADD_SETTING,
    payload: {
      status,
    },
  };
}

function receiveSettingAction(setting) {
  return {
    type: ActionType.RECEIVE_SETTING,
    payload: {
      setting,
    },
  };
}

function updateSettingFileAction(status) {
  return {
    type: ActionType.UPDATE_SETTING,
    payload: {
      status,
    },
  };
}

function asyncAddSetting(formData) {
  return async (dispatch) => {
    try {
      const { status } = await api.createSetting(formData);
      dispatch(addSettingActionCreator({ status }));
    } catch (error) {
      console.log(error.message);
    }
  };
}

function asyncGetSetting(id_schedule) {
  return async (dispatch) => {
      try {
        const setting = await api.getSettingFile(id_schedule)
        dispatch(receiveSettingAction(setting));
      } catch (error) {
        console.log(error.message);
      }
    };
}

function asyncDeleteFile(id_file) {
  return async (dispatch) => {
    try {
      const { status } = await api.deleteSettingFile(id_file);
      dispatch(updateSettingFileAction({ status }));
    } catch (error) {
      console.log(error.message);
    }
  };
}

function asyncCreateSharingSchedule(users) {
  return async (dispatch) => {
    try {
      const { status } = await api.createSharingSchedule(users);
      return status
    } catch (error) {
      console.log(error.message);
    }
  };
}

export {
  ActionType,
  asyncAddSetting,
  asyncGetSetting,
  asyncDeleteFile,
  asyncCreateSharingSchedule,
};