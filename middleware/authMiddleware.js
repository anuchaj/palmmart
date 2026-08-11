const jwt = require("jsonwebtoken");

// Verifies the JWT and allows only authenticated administrators to continue.
const requireAuth = (req, res, next) => {
    const token = req.cookies?.token;

    if (!token) {
        return res.redirect("/admin/login");
    }

    try {
        const decoded = jwt.verify(token, process.env.JWT_SECRET);

        if (decoded.role !== "admin") {
            res.clearCookie("token");
            return res.status(403).send("Access denied.");
        }

        req.user = decoded;
        next();
    } catch (error) {
        console.error("Authentication failed:", error.message);
        res.clearCookie("token");
        res.redirect("/admin/login");
    }
};

module.exports = requireAuth;
