var express = require("express");
var router = express.Router();
let { dataRole, dataUser } = require("../utils/data2");

router.get("/", function (req, res) {
  let result = dataUser.filter(function (item) {
    return !item.isDeleted;
  });
  res.send(result);
});

router.get("/:username", function (req, res) {
  let username = req.params.username;
  let result = dataUser.filter(function (item) {
    return item.username == username && !item.isDeleted;
  });

  if (result.length) {
    res.send(result[0]);
  } else {
    res.status(404).send({ message: "USERNAME NOT FOUND" });
  }
});

router.post("/", function (req, res) {
  let roleId = req.body.roleId || (req.body.role && req.body.role.id);
  let getRole = dataRole.filter(function (item) {
    return item.id == roleId && !item.isDeleted;
  });

  if (!getRole.length) {
    res.status(404).send({ message: "ROLE ID NOT FOUND" });
    return;
  }

  let existedUser = dataUser.filter(function (item) {
    return item.username == req.body.username && !item.isDeleted;
  });

  if (existedUser.length) {
    res.status(400).send({ message: "USERNAME ALREADY EXISTS" });
    return;
  }

  let newUser = {
    username: req.body.username,
    password: req.body.password,
    email: req.body.email,
    fullName: req.body.fullName,
    avatarUrl: req.body.avatarUrl,
    status: req.body.status,
    loginCount: req.body.loginCount || 0,
    role: {
      id: getRole[0].id,
      name: getRole[0].name,
      description: getRole[0].description,
    },
    creationAt: new Date(Date.now()),
    updatedAt: new Date(Date.now()),
  };

  dataUser.push(newUser);
  res.send(newUser);
});

router.put("/:username", function (req, res) {
  let username = req.params.username;
  let result = dataUser.filter(function (item) {
    return item.username == username && !item.isDeleted;
  });

  if (!result.length) {
    res.status(404).send({ message: "USERNAME NOT FOUND" });
    return;
  }

  result = result[0];

  let roleId = req.body.roleId || (req.body.role && req.body.role.id);
  if (roleId) {
    let getRole = dataRole.filter(function (item) {
      return item.id == roleId && !item.isDeleted;
    });

    if (!getRole.length) {
      res.status(404).send({ message: "ROLE ID NOT FOUND" });
      return;
    }

    result.role = {
      id: getRole[0].id,
      name: getRole[0].name,
      description: getRole[0].description,
    };
  }

  let keys = Object.keys(req.body);
  for (const key of keys) {
    if (
      Object.prototype.hasOwnProperty.call(result, key) &&
      key !== "role" &&
      key !== "roleId"
    ) {
      result[key] = req.body[key];
    }
  }

  result.updatedAt = new Date(Date.now());
  res.send(result);
});

router.delete("/:username", function (req, res) {
  let username = req.params.username;
  let result = dataUser.filter(function (item) {
    return item.username == username && !item.isDeleted;
  });

  if (result.length) {
    result = result[0];
    result.isDeleted = true;
    result.updatedAt = new Date(Date.now());
    res.send(result);
  } else {
    res.status(404).send({ message: "USERNAME NOT FOUND" });
  }
});

module.exports = router;
