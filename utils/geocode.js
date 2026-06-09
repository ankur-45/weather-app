const request = require('postman-request');

const geoCode = (address, callback) => {
  const url = `https://api.positionstack.com/v1/forward?access_key=4445275eabeff548e40930a97fd8a6c1&query=${encodeURIComponent(address)}&country=US`;

  request({ url, json: true }, (error, response) => {
    if (error) {
      callback('Unable to connect to location services', undefined);
    } else if (response.body.error) {
      callback(response.body.error.message, undefined);
    } else if (response.body.data.length === 0) {
      callback('Unable to find the location', undefined);
    } else {
      callback(undefined, {
        latitude: response.body.data[0].latitude,
        longitude: response.body.data[0].longitude,
        location: response.body.data[0].locality,
      });
    }
  });
};

module.exports = geoCode;
