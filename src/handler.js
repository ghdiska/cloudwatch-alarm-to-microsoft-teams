'use strict';
const {generateMessage} = require('./teams_message');
const {sendMessage} = require('./notification');

/**
 * @param {object} event
 */
exports.processEvent = async function(event) {
  console.log(event);
  // The logic to filter out auto-scaling alarms has been removed.
  // If you need to filter out specific alarms, you can add your logic here.
  await sendMessage(generateMessage(event));
};
