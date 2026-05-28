const { authJwt } = require("../middleware");
const controller = require("../controllers/user.controller");
const querystring = require('querystring');
module.exports = function(app) {
  app.use(function(req, res, next) {
    next();
  });

  app.get(
    "/api/homapark/reset-password", function (req, res) {
          const query = querystring.stringify({
              "token": req.query.token
          });
        res.redirect('http://localhost:8081/resetPassword?'+ query);
       },
    controller.resetPassword
  );

  app.post(
    "/api/homapark/reset-passwords",
    controller.changePassword
  );
  
  app.post(
    "/api/homapark/forgot-password",
    controller.forgot
  );

  app.get(
      "/api/homapark/find-user",
      controller.findUser
  )
};
