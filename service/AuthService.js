const jwt = require('jsonwebtoken');
const bcrypt = require('bcryptjs');

class AuthService {
    constructor(model) {
        this.model = model
    }

    async PostRegInfo(body) {
        const user = await this.model.users.create(body);

        const token = jwt.sign({ id : user._id }, '1111', { expiresIn : '1d' });
        return token
    }

    async PostLoginInfo(body) {
        const findUser = await this.model.users.findOne({ email : body.email });
        
        if (!findUser) {
            throw new Error("invalid email or password.");
        }

        const IsAuth = await bcrypt.compare(body.password, findUser.password);
        if (!IsAuth) {
            throw new Error("invalid email or password.");
        }

        const token = jwt.sign({ id : findUser._id }, '1111', { expiresIn : '1d' });

        return { token };
    }

    async getMainPage(Uid) {
        const user = await this.model.users.findById(Uid);
        return user;
    }

    async authMe(id) {
        const user = await this.model.users.findById(id);
        return user;
    }
}

module.exports = AuthService;