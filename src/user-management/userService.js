const users = [];

function createUser(name, email) {
    if (!name || !email) {
        throw new Error("Name and email are required");
    }

    const existingUser = users.find(
        user => user.email === email
    );

    if (existingUser) {
        throw new Error("User already exists");
    }

    const user = {
        id: users.length + 1,
        name,
        email,
        createdAt: new Date()
    };

    users.push(user);
    return user;
}

function getUsers() {
    return users;
}

function getUserById(id) {
    return users.find(user => user.id === Number(id));
}

function updateUser(id, updatedData) {
    const user = getUserById(id);

    if (!user) {
        throw new Error("User not found");
    }

    user.name = updatedData.name || user.name;
    user.email = updatedData.email || user.email;

    return user;
}

function deleteUser(id) {
    const index = users.findIndex(
        user => user.id === Number(id)
    );

    if (index === -1) {
        throw new Error("User not found");
    }

    return users.splice(index, 1)[0];
}

module.exports = {
    createUser,
    getUsers,
    getUserById,
    updateUser,
    deleteUser
};