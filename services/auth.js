const sessionIdToUserMap = new Map();
const jwt = require('jsonwebtoken')
const secret = "secret@123";


// this is for stateless auth using jwt......
function setUser(user) {

    return jwt.sign({
        _id: user._id,
        name: user.name,
        email: user.email,
        role: user.role,
    },
        secret
    );
};

function getUser(token) {
    if (!token) return null;
    try {
        return jwt.verify(token, secret)
    } catch (error) {
        return null;
    }

}

module.exports = {
    setUser,
    getUser
}