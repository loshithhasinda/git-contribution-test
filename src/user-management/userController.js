const userService = require("./userService");

function registerUser(req, res) {
    try {
        const { name, email } = req.body;
        const user = userService.createUser(name, email);

        res.status(201).json({
            success: true,
            data: user
        });
    } catch (error) {
        res.status(400).json({
            success: false,
            message: error.message
        });
    }
}

function listUsers(req, res) {
    try {
        res.json({
            success: true,
            data: userService.getUsers()
        });
    } catch (error) {
        res.status(500).json({
            success: false,
            message: "Unable to retrieve users"
        });
    }
}

module.exports = {
    registerUser,
    listUsers
};