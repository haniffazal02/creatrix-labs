const axios = require("axios");
const FormData = require("form-data");
const fs = require("fs");

const form = new FormData();

form.append("video", fs.createReadStream("testvideo.mp4"));

axios.post("http://localhost:5000/analyze", form, {
  headers: form.getHeaders()
})
.then(res => {
  console.log(res.data);
})
.catch(err => {
  console.error(err.response?.data || err.message);
});