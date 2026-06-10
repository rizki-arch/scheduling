import UserService from './keycloak';
const api = (() => {
  const BASE_URL_API = `${process.env.REACT_APP_API_URL}`;
  const BASE_API_INVENTORY = `${process.env.REACT_APP_INVENTORY_URL}`;
  const BASE_API_SCHEDULING = `${process.env.REACT_APP_SCHEDULING_URL}`;

  async function _fetchWithAuth(url, options = {}) {
    return fetch(url, {
      ...options,
      mode: 'cors',
      headers: {
        ...options.headers,
        Authorization: `Bearer ${UserService.getToken()}`,
      },
    });
  }

  function putAccessToken(token) {
    localStorage.setItem('accessToken', UserService.getToken());
  }

  function getAccessToken() {
    return localStorage.getItem('accessToken');
  }

  async function getService() {
    var requestOptions = {
        method: 'GET',
        redirect: 'follow',
    };
    const response = await fetch(`/v1/AppForm/service`, requestOptions)
    const responseJson = await response.json();
    const { data, message } = responseJson;
    return data;
  }

  async function getSchedules(email) {
      const response = await _fetchWithAuth(`${BASE_URL_API}/api/schedules?email=${email}`, {
        method: 'GET',
        headers: {
          'Content-Type': 'application/json',
        }
      });

      const confirm = await response.json();
      return confirm;
  }

  async function getMySchedule(email) {
    const response = await _fetchWithAuth(`${BASE_URL_API}/api/userActivity/${email}`, {
      method: 'GET',
      headers: {
        'Content-Type': 'application/json',
      }
    });

    const confirm = await response.json();
    return confirm;
  }

  async function getScheduleStep({step, email}) {
    const response = await _fetchWithAuth(`${BASE_URL_API}/api/schedule?status=${step}&email=${email}`, {
      method: 'GET',
      headers: {
        'Content-Type': 'application/json',
      }
    });

    const confirm = await response.json();
    return confirm;
  }

  async function getScheduleById(id) {
    const response = await _fetchWithAuth(`${BASE_URL_API}/api/schedule/${id}`, {
      method: 'GET',
      headers: {
        'Content-Type': 'application/json',
      }
    });

    const data = await response.json();
    return data;
  }

  async function createSchedule({ title, destination, planDate, period, status, email, created_id, roles }) {
     const response = await _fetchWithAuth(`${BASE_URL_API}/api/schedule`, {
       method: 'POST',
       headers: {
         'Content-Type': 'application/json',
         'Accept': 'application/json',
       },
       body: JSON.stringify({
         title,
         destination,
         plan_date: planDate,
         period,
         status,
         email,
         created_id,
         id_activity: 1,
         id_product_service: 1,
         roles,
       }),
     });
     const responseJson = await response.json();
     return responseJson;
  }

  async function updateSchedule({ plan, status, updated_id }) {
    const response = await _fetchWithAuth(`${BASE_URL_API}/api/schedule/${plan}`, {
      method: 'PUT',
      headers: {
        'Content-Type': 'application/json',
        'Accept': 'application/json',
      },
      body: JSON.stringify({
        id:  plan,
        status,
        updated_id
      }),
    });
    const responseJson = await response.json();
    return responseJson;
  }

  async function updateDataSchedule({ idSchedule, title, destination, planDate, period, updated_id }) {
    const response = await _fetchWithAuth(`${BASE_URL_API}/api/schedules/${idSchedule}`, {
      method: 'PUT',
      headers: {
        'Content-Type': 'application/json',
        'Accept': 'application/json',
      },
      body: JSON.stringify({
        id: idSchedule,
        title,
        destination,
        plan_date: planDate,
        period,
        updated_id
      }),
    });
    const responseJson = await response.json();
    return responseJson;
  }

  async function updateScheduleApprove({ id, approve }) {
    const response = await _fetchWithAuth(`${BASE_URL_API}/api/schedule/${id}`, {
      method: 'PUT',
      headers: {
        'Content-Type': 'application/json',
        'Accept': 'application/json',
      },
      body: JSON.stringify({
        id,
        approve
      }),
    });
    const responseJson = await response.json();
    return responseJson;
  }

 async function deletedSchedule({ id_schedule, deleted_id }) {
  const response = await _fetchWithAuth(`${BASE_URL_API}/api/schedule/delete`, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      'Accept': 'application/json',
    },
    body: JSON.stringify({
      id:  id_schedule,
      deleted_id
    }),
  });
  const responseJson = await response.json();
  return responseJson;
}

async function getReportSchedule({id}) {
  const response = await _fetchWithAuth(`${BASE_URL_API}/api/schedules/searchReport?sc.id=${id}`, {
    method: 'GET',
    redirect: 'follow'
  });

  const results = await response.json();
  return results;
}

  async function createActivity({ isoDate, plan, description, created_id }) {
    const response = await _fetchWithAuth(`${BASE_URL_API}/api/actualActivity`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Accept': 'application/json',
      },
      body: JSON.stringify({
        id_schedule: plan,
        activity_date: isoDate,
        description,
        created_id
      }),
    });
    const responseJson = await response.json();
    return responseJson;
  }

  async function updateActivity({ description, activityId, updated_id }) {
    const response = await _fetchWithAuth(`${BASE_URL_API}/api/actualActivity/${activityId}`, {
      method: 'PUT',
      headers: {
        'Content-Type': 'application/json',
        'Accept': 'application/json',
      },
      body: JSON.stringify({
        id: activityId,
        description,
        updated_id
      }),
    });
    const responseJson = await response.json();
    return responseJson;
  }

  async function deleteActivity({ value, deleted_id }) {
    const response = await _fetchWithAuth(`${BASE_URL_API}/api/actualActivity/${value}`, {
      method: 'DELETE',
      headers: {
        'Content-Type': 'application/json',
        'Accept': 'application/json',
      },
      body: JSON.stringify({
        id: value,
        deleted_id
      }),
    });
    const responseJson = await response.json();
    return responseJson;
  }

  async function getActivity(id_schedule) {
   const response = await _fetchWithAuth(`${BASE_URL_API}/api/actualActivity/${id_schedule}`, {
    method: 'GET',
    headers: {
      'Content-Type': 'application/json',
    }
   });

   const confirm = await response.json();
   return confirm;
  }

  async function getActivityByEmail({id_schedule, email}) {
     const response = await _fetchWithAuth(`${BASE_URL_API}/api/actualActivity?id_schedule=${id_schedule}&email=${email}`, {
      method: 'GET',
      headers: {
        'Content-Type': 'application/json',
      }
     });

     const confirm = await response.json();
     return confirm;
  }

  async function getActivityByIdScheduleGroupBy(id_schedule) {
    const response = await _fetchWithAuth(`${BASE_URL_API}/api/actualActivity/filters/?id_schedule=${id_schedule}`, {
     method: 'GET',
     headers: {
       'Content-Type': 'application/json',
     }
    });

    const confirm = await response.json();
    return confirm;
  }

  async function createParticipants(data) {
    const response = await _fetchWithAuth(`${BASE_URL_API}/api/userActivity`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Accept': 'application/json',
      },
      body: JSON.stringify({
        data: data,
      }),
    });
    const responseJson = await response.json();
    return responseJson;
  }

  async function getParticipants(idSchedule) {
    const response = await _fetchWithAuth(`${BASE_URL_API}/api/participants/${idSchedule}`, {
     method: 'GET',
     headers: {
       'Content-Type': 'application/json',
     }
    });
 
    const confirm = await response.json();
    return confirm;
  }

  async function getParticipant(actual_activity_id) {
    const response = await _fetchWithAuth(`${BASE_URL_API}/api/participant/${actual_activity_id}`, {
     method: 'GET',
     headers: {
       'Content-Type': 'application/json',
     }
    });
 
    const confirm = await response.json();
    return confirm;
  }

  async function createAdditional({ plan, categoryJson, title, description, cost, participant, created_id }) {
    const response = await _fetchWithAuth(`${BASE_URL_API}/api/additional`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Accept': 'application/json',
      },
      body: JSON.stringify({
        id_schedule: plan,
        category: categoryJson,
        title,
        description,
        cost,
        participant,
        created_id
      }),
    });
    const responseJson = await response.json();
    return responseJson;
  }

  async function updateAdditional({ idAdditional, plan, categoryJson, title, description, cost, participant, updated_id }) {
    const response = await _fetchWithAuth(`${BASE_URL_API}/api/additional/${idAdditional}`, {
      method: 'PUT',
      headers: {
        'Content-Type': 'application/json',
        'Accept': 'application/json',
      },
      body: JSON.stringify({
        id: idAdditional,
        id_schedule: plan,
        category: categoryJson,
        title,
        description,
        cost,
        participant,
        updated_id
      }),
    });
    const responseJson = await response.json();
    return responseJson;
  }

  async function getAdditional(id_schedule) {
    const response = await _fetchWithAuth(`${BASE_URL_API}/api/additional/${id_schedule}`, {
     method: 'GET',
     headers: {
       'Content-Type': 'application/json',
     }
    });
 
    const confirm = await response.json();
    return confirm;
  }

  async function getDocumentation(schedule_id) {
    const response = await _fetchWithAuth(`${BASE_URL_API}/api/documentation/${schedule_id}`, {
     method: 'GET',
     headers: {
       'Content-Type': 'application/json',
     }
    });
 
    const confirm = await response.json();
    return confirm;
  }

  async function createDocumentation({ plan, idProductService, idActivity, fileId, fileNumber }) {
    const response = await _fetchWithAuth(`${BASE_URL_API}/api/documentation`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Accept': 'application/json',
      },
      body: JSON.stringify({
        schedule_id: plan,
        services: idProductService,
        product_activity_id: idActivity,
        file_id: fileId,
        file_number: fileNumber
      }),
    });
    const responseJson = await response.json();
    return responseJson;
  }

  async function updateDocumentation({ plan, idProductService = null, idActivity = null, fileId, fileNumber }) {
    const response = await _fetchWithAuth(`${BASE_URL_API}/api/documentation`, {
      method: 'PUT',
      headers: {
        'Content-Type': 'application/json',
        'Accept': 'application/json',
      },
      body: JSON.stringify({
        schedule_id: plan,
        services: idProductService,
        product_activity_id: idActivity,
        file_id: fileId,
        file_number: fileNumber
      }),
    });
    const responseJson = await response.json();
    return responseJson;
  }

  async function createApproval(arr) {
    const response = await _fetchWithAuth(`${BASE_URL_API}/api/approval`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Accept': 'application/json',
      },
      body: JSON.stringify({
        data: arr,
      }),
    });
    const responseJson = await response.json();
    return responseJson;
  }

  async function createSetting(formData) {
      var requestOptions = {
        method: 'POST',
        redirect: 'follow',
        body: formData,
      };
      const response = await fetch(`${BASE_URL_API}/api/setting`, requestOptions)
      const responseJson = await response.json();
    return responseJson;
  }

  async function getSettingFile(id_schedule) {
    const response = await _fetchWithAuth(`${BASE_URL_API}/api/setting/${id_schedule}`, {
      method: 'GET',
      redirect: 'follow'
    });

    const results = await response.json();
    return results;
  }

  async function deleteSettingFile(id_file) {
    const response = await _fetchWithAuth(`${BASE_URL_API}/api/setting/${id_file}`, {
      method: 'DELETE',
      headers: {
        'Content-Type': 'application/json',
        'Accept': 'application/json',
      },
      body: JSON.stringify({
        id: id_file
      }),
    });
    const responseJson = await response.json();
    return responseJson;
  }

  async function createSharingSchedule(users) {
    const response = await _fetchWithAuth(`${BASE_URL_API}/api/settingUsers`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Accept': 'application/json',
      },
      body: JSON.stringify({
        users: users,
      }),
    });
    const responseJson = await response.json();
    return responseJson;
  }

   async function getNotification() {
    const response = await _fetchWithAuth(`${BASE_URL_API}/api/notification`, {
     method: 'GET',
     headers: {
       'Content-Type': 'application/json',
     }
    });
 
    const confirm = await response.json();
    return confirm;
   }

   async function getHierarchy({id_user, groups}) {
    const response = await _fetchWithAuth(`${BASE_URL_API}/api/hierarchys?id_user=${id_user}&groups=${groups}`, {
     method: 'GET',
     headers: {
       'Content-Type': 'application/json',
     }
    });
 
    const confirm = await response.json();
    return confirm;
   }

   async function getHierarchyObjectById (id){
    const response = await _fetchWithAuth(`${BASE_URL_API}/api/hierarchy/${id}`, {
    method: 'GET',
     headers: {
       'Content-Type': 'application/json',
     }
    });

    const hierarchy = await response.json();
    return hierarchy;
   }

   async function getShareObjectById (id){
       const response = await _fetchWithAuth(`${BASE_URL_API}/api/share/${id}`, {
       method: 'GET',
        headers: {
          'Content-Type': 'application/json',
        }
       });

       const share = await response.json();
       return share;
   }

   async function getShare({email}) {
    const response = await _fetchWithAuth(`${BASE_URL_API}/api/share?email=${email}`, {
     method: 'GET',
     headers: {
       'Content-Type': 'application/json',
     }
    });
 
    const confirm = await response.json();
    return confirm;
   }

   async function postSettings({ name, email, status, params, id_user, owner }) {
    const response = await _fetchWithAuth(`${BASE_URL_API}/api/${params}`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Accept': 'application/json',
      },
      body: JSON.stringify({
        name,
        email,
        status,
        id_user,
        owner
      }),
    });
    const responseJson = await response.json();
    return responseJson;
  }

  async function putSettings({ id, name, email, status, params, id_user, owner }) {
      const response = await _fetchWithAuth(`${BASE_URL_API}/api/${params}/${id}`, {
        method: 'PUT',
        headers: {
          'Content-Type': 'application/json',
          'Accept': 'application/json',
        },
        body: JSON.stringify({
          name,
          email,
          status,
          id_user,
          owner
        }),
      });
      const responseJson = await response.json();
      return responseJson;
    }

    async function deleteSettings(params) {
          const response = await _fetchWithAuth(`${BASE_URL_API}/api/${params}`, {
            method: 'DELETE',
            headers: {
              'Content-Type': 'application/json',
              'Accept': 'application/json',
            },
          });
          const responseJson = await response.json();
          return responseJson;
    }

   async function getUserActivityByIdActivity(id) {
    const response = await _fetchWithAuth(`${BASE_URL_API}/api/userActivity?id_activity=${id}`, {
     method: 'GET',
     headers: {
       'Content-Type': 'application/json',
     }
    });
 
    const confirm = await response.json();
    return confirm;
   }

   async function deleteUserActivityById({ id, deleted_id }) {
    const response = await _fetchWithAuth(`${BASE_URL_API}/api/userActivity/delete`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Accept': 'application/json',
      },
      body: JSON.stringify({
        id,
        deleted_id
      }),
    });
    const responseJson = await response.json();
    return responseJson;
  }

// API OPS
   async function getUsers() {
    const response = await _fetchWithAuth(`${BASE_URL_API}/api/mutuapps/participant`, {
      method: 'GET',
      headers: {
       'Content-Type': 'application/json',
     }
    });

    const results = await response.json();
    return results;
  }

  async function getServices() {
    const response = await _fetchWithAuth(`${BASE_URL_API}/api/mutuapps/productServices`, {
      method: 'GET',
      redirect: 'follow',
    });

    const results = await response.json();
    return results;
  }

  async function getEmployee() {
    const response = await _fetchWithAuth(`${BASE_URL_API}/api/mutuapps/employee`, {
      method: 'GET',
      redirect: 'follow'
    });

    const results = await response.json();
    return results;
  }

  async function getProductActivity(id_product_service) {
    const response = await _fetchWithAuth(`${BASE_URL_API}/api/mutuapps/productActivity/${id_product_service}`, {
      method: 'GET',
      redirect: 'follow'
    });

    const results = await response.json();
    return results;
  }

  async function getUserObject({id}) {
    const response = await _fetchWithAuth(`${BASE_URL_API}/api/user/search/?id=${id}`, {
      method: 'GET',
      redirect: 'follow'
    });
  
    const results = await response.json();
    return results;
  }

  async function createUser({ name, email, profession, position, group, created_id }) {
    const response = await _fetchWithAuth(`${BASE_URL_API}/api/user`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Accept': 'application/json',
      },
      body: JSON.stringify({
        name,
        email,
        profession,
        status: position,
        groups_id: group.groups_id,
        groups_level_id: group.id,
        created_id,
      }),
    });
    const responseJson = await response.json();
    return responseJson;
 }

 async function updateUser({id, name, email, profession, position, group}) {
  const response = await _fetchWithAuth(`${BASE_URL_API}/api/user/update/?id=${id}`, {
    method: 'PUT',
    headers: {
      'Content-Type': 'application/json',
      'Accept': 'application/json',
    },
    body: JSON.stringify({
      name,
      email,
      profession,
      status: position,
      id_group: group.groups_id,
      groups_level_id: group.id,
      updated_at: new Date().toISOString(),
      updated_id: UserService.getUsername().sub
    }),
  });
  const responseJson = await response.json();
  return responseJson;
 }

 async function deleteUser(idUser) {
  const response = await _fetchWithAuth(`${BASE_URL_API}/api/user/update/?id=${idUser}`, {
    method: 'PUT',
    headers: {
      'Content-Type': 'application/json',
      'Accept': 'application/json',
    },
    body: JSON.stringify({
      deleted_at: new Date().toISOString(),
      deleted_id: UserService.getUsername().sub
    }),
  });
  const responseJson = await response.json();
  return responseJson;
 }

 async function createUserBatch(arr) {
  const response = await _fetchWithAuth(`${BASE_URL_API}/api/user/Batch`, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      'Accept': 'application/json',
    },
    body: JSON.stringify({
      data: arr,
    }),
  });
  const responseJson = await response.json();
  return responseJson;
 }

 async function getUsersByGroup(email) {
  const response = await _fetchWithAuth(`${BASE_URL_API}/api/users?email=${email}`, {
    method: 'GET',
    redirect: 'follow'
  });

  const results = await response.json();
  return results;
}

async function getScheduleShare(schedule_id) {
  const response = await _fetchWithAuth(`${BASE_URL_API}/api/scheduleShare/${schedule_id}`, {
   method: 'GET',
   headers: {
     'Content-Type': 'application/json',
   }
  });

  const confirm = await response.json();
  return confirm;
}

async function deleteScheduleShare(id) {
  const response = await _fetchWithAuth(`${BASE_URL_API}/api/scheduleShare/${id}`, {
   method: 'DELETE',
   headers: {
     'Content-Type': 'application/json',
   }
  });

  const confirm = await response.json();
  return confirm;
}

async function getApprovalFinal(id_schedule) {
  const response = await _fetchWithAuth(`${BASE_URL_API}/api/approval/filters/?approval.id_schedule=${id_schedule}`, {
    method: 'GET',
    headers: {
      'Content-Type': 'application/json',
      'Accept': 'application/json',
    },
  });
  const responseJson = await response.json();
  return responseJson;
}

async function putApproval({ id_schedule, email, status, updated_at}) {
  const response = await _fetchWithAuth(`${BASE_URL_API}/api/approval/update/?id_schedule=${id_schedule}&email=${email}`, {
    method: 'PUT',
    headers: {
      'Content-Type': 'application/json',
      'Accept': 'application/json',
    },
    body: JSON.stringify({
      id_schedule,
      status,
      updated_at
    }),
  });
  const responseJson = await response.json();
  return responseJson;
 }

 async function getUser(userId) {
  const response = await _fetchWithAuth(`${BASE_URL_API}/api/mutuapps/getUserById/${userId}`, {
    method: 'GET',
    redirect: 'follow'
  });

  const results = await response.json();
  return results;
}

async function getObjUser({ email }) {
  const response = await _fetchWithAuth(`${BASE_URL_API}/api/users/groupsLevel/?email=${email}`, {
    method: 'GET',
    redirect: 'follow'
  });

  const results = await response.json();
  return results;
}

async function getCompetency(userId) {
  const response = await _fetchWithAuth(`${BASE_URL_API}/api/mutuapps/getCompetency/${userId}`, {
    method: 'GET',
    redirect: 'follow'
  });

  const results = await response.json();
  return results;
}
 
async function getInventory() { 
  const response = await _fetchWithAuth(`${BASE_API_INVENTORY}/api/v1/products/distribute/?email=${UserService.getUsername().email}`, {
   method: 'GET',
   headers: {
     'Content-Type': 'application/json',
   }
  });

  const confirm = await response.json();
  return confirm;
 }

 async function getTools(actual_activity_id) { 
  const response = await _fetchWithAuth(`${BASE_URL_API}/api/additionals/tools?actual_activity_id=${actual_activity_id}`, {
   method: 'GET',
   headers: {
     'Content-Type': 'application/json',
   }
  });

  const confirm = await response.json();
  return confirm;
 }

 async function createInventory(...args) {
  const response = await _fetchWithAuth(`${BASE_URL_API}/api/additional/tools`, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      'Accept': 'application/json',
    },
    body: JSON.stringify(...args),
  });
  const responseJson = await response.json();
  return responseJson;
 }

 async function createNotificationServices({ title, destination, scheduleId}) {
  const response = await _fetchWithAuth(`${BASE_URL_API}/api/calendar`, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      'Accept': 'application/json',
    },
    body: JSON.stringify({
      title: title,
      destination: destination,
      scheduleId: scheduleId,
      email: UserService.getUsername().email
    }),
  });
  const responseJson = await response.json();
  return responseJson;
 }

 async function updateNotificationServices(scheduleId) {
  const response = await _fetchWithAuth(`${BASE_URL_API}/api/userActivity/google`, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      'Accept': 'application/json',
    },
    body: JSON.stringify({
      scheduleId: scheduleId,
      email: UserService.getUsername().email,
      google: true
    }),
  });
  const responseJson = await response.json();
  return responseJson;
 }

 async function getGroupsLevel() {
  const response = await _fetchWithAuth(`${BASE_URL_API}/api/groupsLevel/all`, {
    method: 'GET',
    headers: {
      'Content-Type': 'application/json',
    }
  });
  const responseJson = await response.json();
  return responseJson;
 }

 async function getObjGroupsLevel(groups_level_id) {
  const response = await _fetchWithAuth(`${BASE_URL_API}/api/groupsLevel/filters/?id=${groups_level_id}`, {
    method: 'GET',
    headers: {
      'Content-Type': 'application/json',
    }
  });
  const responseJson = await response.json();
  return responseJson;
 }

async function createScheduling( ...args ) {
  const response = await _fetchWithAuth(`${BASE_API_SCHEDULING}/api/schedule/create`, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      'Accept': 'application/json',
    },
    body: JSON.stringify(...args),
  });
  const responseJson = await response.json();
  return responseJson;
}

async function createSchedulingActivity( ...args ) {
  const response = await _fetchWithAuth(`${BASE_API_SCHEDULING}/api/actualActivitys/create`, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      'Accept': 'application/json',
    },
    body: JSON.stringify(...args),
  });
  const responseJson = await response.json();
  return responseJson;
}

async function createSchedulingObject( ...args ) {
  const response = await _fetchWithAuth(`${BASE_API_SCHEDULING}/api/object_activity/create`, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      'Accept': 'application/json',
    },
    body: JSON.stringify(...args),
  });
  const responseJson = await response.json();
  return responseJson;
}

async function searchScheduling(id) {
  const response = await _fetchWithAuth(`${BASE_API_SCHEDULING}/api/schedules/search/?ua.schedule_id=${id}`, {
    method: 'GET',
    headers: {
      'Content-Type': 'application/json',
    }
  });
  const responseJson = await response.json();
  return responseJson;
}

async function selectScheduling(id) {
  const response = await _fetchWithAuth(`${BASE_API_SCHEDULING}/api/schedule/searchTable/?ticket=${id}`, {
    method: 'GET',
    headers: {
      'Content-Type': 'application/json',
    }
  });
  const responseJson = await response.json();
  return responseJson;
}


async function asyncCreateProject( ...args ) {
  const response = await _fetchWithAuth(`https://api-service.mutuapps.com/api-audit/v1.0/projects/create`, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      'Accept': 'application/json',
    },
    body: JSON.stringify(...args),
  });
  const responseJson = await response.json();
  return responseJson;
}

async function asyncProject(id) {
  const response = await _fetchWithAuth(`https://api-service.mutuapps.com/api-audit/v1.0/projects/search/?schedule_id=${id}`, {
    method: 'GET',
    headers: {
      'Content-Type': 'application/json',
    } 
  });
  const responseJson = await response.json();
  return responseJson;
}
  
  return {
    putAccessToken,
    getAccessToken,
    getService,
    getSchedules,
    getScheduleStep,
    createSchedule,
    getReportSchedule,
    getUsers,
    createActivity,
    updateActivity,
    deleteActivity,
    getActivity,
    getActivityByEmail,
    getActivityByIdScheduleGroupBy,
    createParticipants,
    createAdditional,
    updateAdditional,
    updateSchedule,
    updateDataSchedule,
    updateScheduleApprove,
    getScheduleById,
    deletedSchedule,
    getMySchedule,
    getAdditional,
    getServices,
    getEmployee,
    getNotification,
    getProductActivity,
    getHierarchy,
    getHierarchyObjectById,
    getUserObject,
    createUser,
    updateUser,
    deleteUser,
    createUserBatch,
    getUser,
    getObjUser,
    getCompetency,
    getParticipants,
    getParticipant,
    getUsersByGroup,
    getUserActivityByIdActivity,
    deleteUserActivityById,
    getDocumentation,
    createDocumentation,
    updateDocumentation,
    createSetting,
    getSettingFile,
    deleteSettingFile,
    createSharingSchedule,
    createApproval,
    getScheduleShare,
    deleteScheduleShare,
    getShare,
    getShareObjectById,
    postSettings,
    putSettings,
    deleteSettings,
    getApprovalFinal,
    putApproval,
    getInventory,
    createInventory,
    createNotificationServices,
    updateNotificationServices,
    getGroupsLevel,
    getObjGroupsLevel,
    createScheduling,
    createSchedulingActivity,
    createSchedulingObject,
    searchScheduling,
    selectScheduling,
    getTools,
    asyncCreateProject,
    asyncProject
  };
})();

export default api;