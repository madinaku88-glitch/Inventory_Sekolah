const jwt = require("jsonwebtoken");

module.exports = (req, res, next) => {
    const header = req.headers.authorization;

    if (!header) {
        return res.status(401).json({ message: "Token tidak ada" });
    }

    const token = header.split(" ")[1];

    try {
        const verify = jwt.verify(token, "secretkey");
        req.user = verify;
        next();
    } catch (err) {
        res.status(401).json({ message: "Token tidak valid" });
    }
};