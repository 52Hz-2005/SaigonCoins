// Kết nối với mongodb đã tải vè máy
// const MongoClient = require("mongodb").MongoClient;
// let _db;
// MongoClient.connect("mongodb://localhost:27017/SaigonCoins").then((client) => {
//   console.log("Kết nối CSDL thành công!");
//   _db = client.db();
// });
// const getDB = () => {
//   if (_db) {
//     return _db;
//   }
//   throw "Không có CSDL";
// };
// module.exports = getDB;

// Kết nối với mongodb trên web

const { MongoClient } = require("mongodb");
let _db;
MongoClient.connect("mongodb+srv://123abc:159357@cluster0.nohize5.mongodb.net/SaigonCoins?retryWrites=true&w=majority&appName=Cluster0")
  .then((client) => {
    console.log("✅ Kết nối MongoDB Atlas thành công!");
    _db = client.db("SaigonCoins"); // Chỉ định DB name
  })
  .catch((err) => {
    console.error("❌ Lỗi kết nối MongoDB:", err);
  });

const getDB = () => {
  if (_db) {
    return _db;
  }
  throw "❌ Chưa kết nối đến MongoDB!";
};

module.exports = getDB;