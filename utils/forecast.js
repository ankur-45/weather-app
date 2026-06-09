const request = require('postman-request');

const forecast = (lat, long, callback) => {
  const url = `https://api.weatherstack.com/current?access_key=20e3d7c73881ef50a0f96168791d15f7&query=${lat},${long}`;

  request({ url: url, json: true }, (error, response) => {
    if (error) {
      callback('Unable to connect to weather services', undefined);
    } else if (response.body.error) {
      callback('Unable to find the location', undefined);
    } else {
      const data = response.body.current;
      const { temperature, feelslike, weather_descriptions, precip } = data;
      callback(
        undefined,
        `It is ${weather_descriptions[0]}. It is currently ${temperature} degrees out. It feels like ${feelslike} and there is ${precip}% chance of rain. `,
      );
    }
  });
};

module.exports = forecast;
