const Student = require("../models/Student");

exports.getStudent = async function (req, res) {
  try {
    const users = await Student.find();
    res.send(users);
  } catch (error) {
    console.log(error);
  }
};

exports.addStudent = async function (req, res) {
  try {
    const users = await Student.create(req.body);
    res.send("Added");
  } catch (error) {
    console.log(error);
  }
};


exports.updateStudent = async function (req, res) {
  try {
    const { id } = req.params;
    await Student.findByIdAndUpdate(id, req.body);
    res.send("Updated");
  } catch (error) {
    console.log(error);
  }
};


exports.deleteUser = async function (req, res) {
  try {
    const { id } = req.params;
    await Student.findByIdAndDelete(id);
    res.send("Deleted");
  } catch (error) {
    console.log(error);
  }
};

exports.bookIssue = async function(req,res){
    try {
        const { id } = req.params;
      await Student.updateOne(
        {
          _id: id,
        },
        {
          $push: {
            books: req.body.id,
          },
        },
      );

      return res.send("Address Updated");
    } catch (error) {
        console.log(error);
        
    }
}

exports.returnBook= async function(req,res){
 try {
        const { id } = req.params;
    if (req.body.address) {
      await Student.updateOne(
        {
          _id: id,
        },
        {
          $pull: {
            books: req.body.id,
          },
        },
      );

      return res.send("Address Updated");
    }
    } catch (error) {
        console.log(error);
        
    }
}
