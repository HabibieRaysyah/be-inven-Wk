const Validator = require("fastest-validator");
const v = new Validator();
const { Item } = require("../models");
const { response } = require("../helpers/response.formatter");
const { where, or, cast } = require("sequelize");
const { Op } = require("sequelize");
const fs = require("fs"); // file system, melakukan seusai yg berhubunan dengan lokasi file
const path = require("path");

module.exports = {
  createItem: async (req, res) => {
    try {
      const { name, stock } = req.body;

      // validasi
      const schema = {
        name: { type: "string", min: 3 },
        stock: { type: "number", postive: true, integer: true },
      };

      // menyiapkan data yg akan divalidasi
      const data = {
        name: name, // fieldDatabase : namadDariReq
        stock: Number(stock), // karena req.body json berupa string , jd stock diubah ke tipe data number pake Number
      };

      const validiate = v.validate(data, schema);

      if (validiate.lengt > 0) {
        // jika hasil validate ada error
        return res.status(400).json(response(400, "Validasi Error", validate));
      }

      // cek jika image tidak diupload (req.file : mengambil input file)
      if (!req.file) {
        return res
          .status(400)
          .json(response(400, "Validasi Error", "Image not found"));
      }

      // PROSES MENYIMPAN DATA MELALUI ORM sequelize
      const item = await Item.create({
        name: data.name, // ambil dari object data yg divalidasi sblmnya
        stock: data.stock,
        image: req.file.filename, // ambil filename hasil dari middleware multer
      });

      return res.status(201).json(response(201, "created", item));
    } catch (err) {
      // penanganan error kodingan di try
      // res : paramet r  func untuk memberikan response (hasi;)
      // response : method dari helpers formatter untuk format hasil outputnya output dalam bentuk jsonn
      return res.status(500).json(response(500, "Server Error", err.message));
    }
  },
  getItem: async (req, res) => {
    try {
      // req.query : ambil params di postman/ambil data acuan untuk search/sort
      // sortBy : ngurutin berdasarkan field apa
      // order : ASC / DESC, opsi pengurutan
      const { name, sortBy, order } = req.query;

      const items = await Item.findAll({
        where: name
          ? {
              [Op.like]: `%${name}%`,
            }
          : {},
        order: sortBy && order ? [[sortBy, order]] : [],
      });
      return res.status(200).json(response(200, "Success", items));
    } catch (err) {
      return res.status(500).json(response(500, "Server Error", err.message));
    }
  },

  showItem: async (req, res) => {
    try {
      // req.params : ambil path dinamis, /items/2. ambil angka 2 (id)
      const { id } = req.params;
      // findByPk : mencari berdasrkan primary key (id)
      const item = await Item.findByPk(id);
      // jika data yg dicari tidak ada di database (artinya angka id nya salah)
      if (!item) {
        return res.status(400).json(response(400, "Data [id] not found"));
      }
      return res.status(200).json(response(200, "Success", item));
    } catch (err) {
      return res.status(500).json(response(500, "Server Erro", err.message));
    }
  },

  updateItem: async (req, res) => {
    try {
      const { id } = req.params;
      const { name, stock } = req.body;
      // const { image } = req.file;

      // validasi
      const schema = {
        name: { type: "string", min: 3 },
        stock: { type: "number", postive: true, integer: true },
      };

      // menyiapkan data yg akan divalidasi
      const data = {
        name: name, // fieldDatabase : namadDariReq
        stock: Number(stock), // karena req.body json berupa string , jd stock diubah ke tipe data number pake Number
      };

      const validiate = v.validate(data, schema);
      if (validiate.lengt > 0) {
        // jika hasil validate ada error
        return res.status(400).json(response(400, "Validasi Error", validate));
      }
      const item = await Item.findByPk(id);
      if (!item) {
        return res
          .status(400)
          .json(response(400, "Validasi Error", "Data not found"));
      }

      // kalau ada file baru , file lama dihapus
      if (req.file) {
        // karna image uda diganti jadi link di getter model , jd ambil yg aslinya pake getDataValue
        const imageName = item.getDataValue("image");
        // cari image ke folder upload
        const filePath = path.join(__dirname, "../uploads", imageName);
        // cek jika file ada di folder tsb
        if (fs.existsSync(filePath)) {
          //hapus file
          fs.unlinkSync(filePath);
        }
      }

      // hasil dari update proses hanya true /false bukan data terbaru
      const updateProcess = await Item.update(
        {
          name: data.name,
          stock: data.stock,
          // jika ada file baru, ambiil filename baru , jika gaaada ambil data asli tanpa link(nama gambar sblmnya)
          image: req.file ? req.file.filename : item.getDataValue("image"),
        },
        {
          where: { id: id },
        },
      );
      // ambil data baru yg uda diupdate
      const newItem = await Item.findByPk(id); // untuk dimunculkan
      return res.status(200).json(response(200, "success", newItem));
    } catch (err) {
      return res.status(500).json(response(500, "Server Error", err.message));
    }
  },

  destory: async (req, res) => {
    try {
      const { id } = req.params;
      const item = await Item.findByPk(id);

      const imageName = item.getDataValue("image");
      // cari image ke folder upload
      const filePath = path.join(__dirname, "../uploads", imageName);
      // cek jika file ada di folder tsb
      if (fs.existsSync(filePath)) {
        //hapus file
        fs.unlinkSync(filePath);
      }

      const items = await Item.destroy({
        where: {
          id: id,
        },
        force: true,
      });

      res.status(201).json(response(201, "destroyed", items));
    } catch (err) {
      return res.status(500).json(response(500, "Server Error", err.message));
    }
  },
};
