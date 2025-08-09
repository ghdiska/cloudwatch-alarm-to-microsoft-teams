'use strict';
const axios = require('axios');
const axiosRetry = require('axios-retry');

axiosRetry(axios, {retries: 5});

/**
 * @param {object} message
 */
async function sendMessage(message) {
  try {
    await axios.post(process.env.WEBHOOK_URL, message);
  } catch (error) {
    console.error('Error sending message to Teams:', error);
    throw error;
  }
}

module.exports = {
  sendMessage,
};
