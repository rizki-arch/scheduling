import { configureStore } from '@reduxjs/toolkit';

// Redux
import scheduleReducer from './schedule/reducer';
import planReducer from './plan/reducer';
import usersReducer from './user/reducer';
import activityReducer from './activity/reducer';
import additionalReducer from './additional/reducer';
import servicesReducer from './services/reducer';
import notificationReducer from './notification/reducer';
import serviceActivityReducer from './serviceActivity/reducer';
import hierarchyReducer from './hierarchy/reducer';
import competencyReducer from './competency/reducer';
import confirmReducer from './confirmed/reducer';
import userActivityReducer from './userActivity/reducer';
import settingReducer from './setting/reducer';
import updateReducer from './update/reducer';
import documentationReducer from './documentation/reducer';
import scheduleShareReducer from './scheduleShare/reducer';
import participantsReducer from './participan/reducer';
import shareReducer from './share/reducer';
import preloadReducer from './preload/reducer';
import approvalReducer from './approval/reducer';
import levelReducer from './groupsLevel/reducer';
import schedulingReducer from './scheduling/reducer';
import schedulingID from './scheduling/scheduling';

const store = configureStore({
  reducer: {
    plans: planReducer,
    schedule: scheduleReducer,
    mySchedule: scheduleReducer,
    users: usersReducer,
    activity: activityReducer,
    additional: additionalReducer,
    services: servicesReducer,
    notif: notificationReducer,
    activitys: serviceActivityReducer,
    hierarchy: hierarchyReducer,
    competency: competencyReducer,
    confirm: confirmReducer,
    user_activity: userActivityReducer,
    setting: settingReducer,
    data: updateReducer,
    documentation: documentationReducer,
    share: scheduleShareReducer,
    participan: participantsReducer,
    set_share: shareReducer,
    isObject: preloadReducer,
    approval: approvalReducer,
    level: levelReducer,
    scheduling: schedulingReducer,
    schedulingID: schedulingID
  },
});

export default store;