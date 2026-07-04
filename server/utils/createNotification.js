

const { Notification } = require("../models");

async function createNotification(userId, message, type) {

  await Notification.create({ userId, message, type });

}

module.exports = createNotification;
