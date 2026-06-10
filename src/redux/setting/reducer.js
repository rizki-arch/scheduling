import { ActionType } from './action';

function settingReducer(setting = [], action = {}) {
  switch (action.type) {
    case ActionType.ADD_SETTING:
      return [...setting, action.payload];
      case ActionType.RECEIVE_SETTING:
        return action.payload.setting;
      case ActionType.UPDATE_SETTING:
        return [...setting, action.payload];
    default:
      return setting;
  }
}

export default settingReducer;