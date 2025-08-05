const express = require("express");
const router = express.Router();
const dbConnect = require("../dbConnect");
const QRCode = require("qrcode");

router.post("/createemp", (req, res) => {
  const { employeeid, email, phone, department } = req.body;

  const sql =
    "INSERT INTO EMPLOYEE (employeeid, email, phone, department) VALUES (?, ?, ?, ?)";

  dbConnect.query(
    sql,
    [employeeid, email, phone, department],
    (err, result) => {
      if (err) {
        return res.status(500).json({ message: err.message });
      }

      return res.status(201).json({
        message: "Employee created successfully",
        created: { employeeid, email, phone, department },
      });
    }
  );
});
router.get("/getallemp", (req, res) => {
  const sql = "SELECT * FROM EMPLOYEE";

  dbConnect.query(
    sql,

    (err, result) => {
      if (err) {
        return res.status(500).json({ message: err.message });
      }

      return res.status(200).json(result);
    }
  );
});

router.post("/createempqr/:employeeid", (req, res) => {
  const { employeeid } = req.params;

  dbConnect.query(
    "SELECT * FROM EMPLOYEE WHERE employeeid = ?",
    [employeeid],
    (err, result) => {
      if (err) {
        return res.status(500).json({ message: err.message });
      }

      if (result.length === 0) {
        return res.status(404).json({ message: "Employee not found" });
      }

      const emp = result[0];
      const qrData = `Employee ID: ${emp.employeeid}\nEmail: ${emp.email}\nPhone: ${emp.phone}\nDepartment: ${emp.department}`;

      QRCode.toDataURL(qrData, (err, qrCodeUrl) => {
        if (err) {
          return res.status(500).json({ message: "QR code generation failed" });
        }

        const updateSql = "UPDATE EMPLOYEE SET qrcode = ? WHERE employeeid = ?";
        dbConnect.query(
          updateSql,
          [qrCodeUrl, employeeid],
          (err, updateResult) => {
            if (err) {
              return res
                .status(500)
                .json({ message: "Failed to update QR code in DB" });
            }

            return res.status(200).json({
              message: "QR Code generated and saved",
              employee: emp,
              qrCode: qrCodeUrl,
            });
          }
        );
      });
    }
  );
});

module.exports = router;
