const userService = require("./userService");

function registerUser(req, res) {
    try {
        const { name, email } = req.body;

        if (!name || !email) {
            return res.status(400).json({
                success: false,
                message: "Name and email are required"
            });
        }

        const user = userService.createUser(name, email);

        return res.status(201).json({
            success: true,
            message: "User registered successfully",
            data: user
        });
    } catch (error) {
        return res.status(400).json({
            success: false,
            message: error.message
        });
    }
}

function listUsers(req, res) {
    return res.status(200).json({
        success: true,
        data: userService.getUsers()
    });
}

module.exports = {
    registerUser,
    listUsers
};