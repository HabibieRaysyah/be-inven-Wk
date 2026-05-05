const { response } = require("express");

module.exports = {
  // key object yg akan dipanggil pas export /reuired di file lain
  response: (status, message, data) => {
    if (data) {
      // kalau responsenya ada data
      return {
        status: status,
        messsage: message,
        data: data,
      };
    } else {
      // kala responnse gaada data (misal error) hasil di pstmanya jgn dikirim key data di jsonnya
      return {
        status: status,
        message: message,
      };
    }
  },
};
