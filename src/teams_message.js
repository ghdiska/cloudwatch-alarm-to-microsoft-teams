'use strict';
const fs = require('fs');
const path = require('path');

/**
 * @param {object} event
 * @return {object}
 */
function generateMessage(event) {
  const templatePath = path.join(__dirname, 'adaptive-card-template.json');
  const template = fs.readFileSync(templatePath, 'utf8');
  const reason = event.detail.state.reason;
  const time = event.time;
  const alarmName = event.detail.alarmName;
  const region = event.region;
  const account = event.account;
  const messageString = template
      .replace('${reason}', reason)
      .replace('${time}', time)
      .replace('${alarmName}', alarmName)
      .replace('${region}', region)
      .replace('${account}', account);

  return {
    'type': 'message',
    'attachments': [
      {
        'contentType': 'application/vnd.microsoft.card.adaptive',
        'contentUrl': null,
        'content': JSON.parse(messageString),
      },
    ],
  };
}

module.exports = {
  generateMessage,
};
