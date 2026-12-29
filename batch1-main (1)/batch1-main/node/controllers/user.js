const User = require("../models/users");

function queryHandler(query) {
  try {
    let filter = {};

    for (let key in query) {
      if (key == "gender") {
        filter[key] = { $eq: query[key] };
      }
      if (key == "amax") {
        filter["age"] = { ...filter["age"], $lte: query[key] };
      }
      if (key == "amin") {
        filter["age"] = { ...filter["age"], $gte: query[key] };
      }
      if (key == "address") {
        filter[key+".city"] = {$eq:query[key]}
        };
    }

    return filter;
  } catch (error) {
    console.log(error);
  }
}

exports.getUser = async function (req, res) {
  try {
    const users = await User.find();
    res.send(users);
  } catch (error) {
    console.log(error);
  }
};

exports.addUser = async function (req, res) {
  try {
    await User.create(req.body);
    res.send("Added");
  } catch (error) {
    console.log(error);
  }
};

exports.updateUser = async function (req, res) {
  try {
    const { id } = req.params;
    if (req.body.address) {
      await User.updateOne(
        {
          _id: id,
        },
        {
          $push: {
            address: req.body.address,
          },
        },
      );

      return res.send("Address Updated");
    }
    await User.findByIdAndUpdate(id, req.body);
    res.send("Updated");
  } catch (error) {
    console.log(error);
  }
};

exports.deleteUser = async function (req, res) {
  try {
    const { id } = req.params;
    await User.findByIdAndDelete(id);
    res.send("Deleted");
  } catch (error) {
    console.log(error);
  }
};

exports.getDataByFilter = async function (req, res) {
  try {
    const filters = queryHandler(req.query);
    console.log(filters);
    
    const users = await User.find(filters);
    res.send(users);
  } catch (error) {
    console.log(error);
  }
};

exports.addAddress = async function (req, res) {
  try {
  } catch (error) {
    console.log(error);
  }
};
