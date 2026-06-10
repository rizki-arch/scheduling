import api from '../../utils/api';
const ActionType = {
    ADD_LEVEL: 'ADD_LEVEL',
    RECEIVE_LEVEL: 'RECEIVE_LEVEL',
    UPDATE_LEVEL: 'UPDATE_LEVEL'
};

function receiveLevelAction(level) {
  return {
    type: ActionType.RECEIVE_LEVEL,
    payload: {
        level,
    },
  };
}

function asyncGetLevel() {
  return async (dispatch) => {
      try {
        const level = await api.getGroupsLevel()
        dispatch(receiveLevelAction(level));
      } catch (error) {
        console.log(error.message);
      }
    };
}

async function asyncGetObjLevel(groups_level_id) {
  
  try {
        const level = await api.getObjGroupsLevel(groups_level_id)
        return level[0]
      } catch (error) {
        console.log(error.message);
      }
   
}

export {
  ActionType,
  asyncGetLevel,
  asyncGetObjLevel
};