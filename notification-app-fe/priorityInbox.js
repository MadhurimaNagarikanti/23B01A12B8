const priorityWeight = {
  placement: 3,
  result: 2,
  event: 1,
};

function getTopNotifications(notifications, limit = 10) {
  return notifications
    .filter(notification => !notification.read)
    .sort((a, b) => {
      const weightDiff =
        priorityWeight[b.type] - priorityWeight[a.type];

      if (weightDiff !== 0) return weightDiff;

      return new Date(b.timestamp) - new Date(a.timestamp);
    })
    .slice(0, limit);
}

const notifications = [
  {
    id: 1,
    type: "placement",
    read: false,
    timestamp: "2026-06-25T09:00:00"
  },
  {
    id: 2,
    type: "event",
    read: false,
    timestamp: "2026-06-25T10:00:00"
  },
  {
    id: 3,
    type: "result",
    read: false,
    timestamp: "2026-06-25T11:00:00"
  },
  {
    id: 4,
    type: "placement",
    read: true,
    timestamp: "2026-06-25T12:00:00"
  }
];

console.log(getTopNotifications(notifications));