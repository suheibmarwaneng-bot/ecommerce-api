const app = require("./app");
const env = require("./config/env");

//Running The Project
app.listen(env.PORT, () => {
  console.log(`Server Running On http:/localhost:${env.PORT}`);
});
