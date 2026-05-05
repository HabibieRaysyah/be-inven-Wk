const express = require("express");
const app = express();
const port = 3001;

const db = require("./models");
const methodOverride= require('method-override')
const itemRoutes = require("./routes/item.routes");
const loanRoutes = require('./routes/loan.routes')
// cek koneksi model - migration - proyek squelize

db.sequelize
  .authenticate()
  .then(() => console.log("database (model) Terkoneski"))
  .catch((error) => console.error(error));

// app.use : mendaftarkan routing atau config header lain , urutannya sblm app.get
app.use(express.json()); // mengijinkan req.body format json
app.use(methodOverride("_method")); // Menggunakan _method PUT PATCH DELETE
app.use("/uploads", express.static("uploads")); // agar gambar yg disimpan di folder upload dibolehkan untuk diambil/dimunculkan di browser (FE)
app.use("/items", itemRoutes); // mendaftarkan routes dan prefix nya
app.use("/loans", loanRoutes)

app.get("/", (req, res) => {});

app.listen(port, () => {
  console.log("Server ini berjalan pada port 3001");
});
