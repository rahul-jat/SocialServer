const RECIEVER_INVITE_ACTIONS = {
  IGNORE: "ignore",
  ACCEPT: "accept",
  REJECT: "reject",
};

const USER_CONNECTION_DATA = [
  "firstName",
  "lastName",
  // "email",
  // "photoUrl",
  // "skills",
];

const USERS_DISPLAY_DATA = [
  "firstName",
  "lastName",
  "email",
  // "gender",
  // "address",
  // "age",
  // "photoUrl",
  // "skills",
];

const INVITE_ACTIONS_STATUS_MAP = {
  send: "Pending",
  ignore: "Ignored",
  accept: "Accepted",
  reject: "Rejected",
};

export {
  RECIEVER_INVITE_ACTIONS,
  USER_CONNECTION_DATA,
  INVITE_ACTIONS_STATUS_MAP,
  USERS_DISPLAY_DATA,
};
