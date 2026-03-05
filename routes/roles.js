var express = require("express");
var router = express.Router();
let { dataRole, dataUser } = require("../utils/data2");

function getNextRoleId() {
  let roleIds = dataRole.map(function (item) {
    return Number.parseInt(String(item.id).replace("r", ""));
  });
  return "r" + (Math.max(...roleIds) + 1);
}

router.get("/", function (req, res) {
  let result = dataRole.filter(function (item) {
    return !item.isDeleted;
  });
  res.send(result);
});

router.get("/:id", function (req, res) {
  let id = req.params.id;
  let result = dataRole.filter(function (item) {
    return item.id == id && !item.isDeleted;
  });

  if (result.length) {
    res.send(result[0]);
  } else {
    res.status(404).send({ message: "ID NOT FOUND" });
  }
});

router.get("/:id/users", function (req, res) {
  let id = req.params.id;
  let getRole = dataRole.filter(function (item) {
    return item.id == id && !item.isDeleted;
  });

  if (!getRole.length) {
    res.status(404).send({ message: "ID NOT FOUND" });
    return;
  }

  let result = dataUser.filter(function (item) {
    return !item.isDeleted && item.role && item.role.id == id;
  });
  res.send(result);
});

router.post("/", function (req, res) {
  let newRole = {
    id: getNextRoleId(),
    name: req.body.name,
    description: req.body.description,
    creationAt: new Date(Date.now()),
    updatedAt: new Date(Date.now()),
  };
  dataRole.push(newRole);
  res.send(newRole);
});

router.put("/:id", function (req, res) {
  let id = req.params.id;
  let result = dataRole.filter(function (item) {
    return item.id == id && !item.isDeleted;
  });

  if (result.length) {
    result = result[0];
    let keys = Object.keys(req.body);
    for (const key of keys) {
      if (Object.prototype.hasOwnProperty.call(result, key)) {
        result[key] = req.body[key];
      }
    }
    result.updatedAt = new Date(Date.now());
    res.send(result);
  } else {
    res.status(404).send({ message: "ID NOT FOUND" });
  }
});

router.delete("/:id", function (req, res) {
  let id = req.params.id;
  let result = dataRole.filter(function (item) {
    return item.id == id && !item.isDeleted;
  });

  if (result.length) {
    result = result[0];
    result.isDeleted = true;
    result.updatedAt = new Date(Date.now());
    res.send(result);
  } else {
    res.status(404).send({ message: "ID NOT FOUND" });
  }
});

module.exports = router;
