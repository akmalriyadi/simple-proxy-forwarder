const Express = require("express");
const bodyParser = require("body-parser");
const Cors = require("cors");
const Axios = require("axios");



const forwardEndpoints = [];

const App = Express();

App.use(bodyParser.json());
App.use(bodyParser.urlencoded({ extended: true }));

App.use("/", async (req, res) => {
  try {
    const response = [];
    for (let url of forwardEndpoints) {
      let resp = null;
      if (req.method == "POST") {
        resp = await Axios.post(url, req.body, { params: req.query });
	
      } else if (req.method == "GET") {
        resp = await Axios.get(url, {
          params: req.query,
        });
      } else if (req.method == "PUT") {
        resp = await Axios.put(url, req.body, {
          params: req.query,
        });
      }

      response.push({
        url,
        response: resp.data,
        status: resp.status,
      });
    }
	console.log("ini query", req.query)
	console.log("ini body", req.body)
	// console.log("ini req", req)
    res.json(response);
  } catch (error) {
    console.log(error);
  }
});

const PORT = process.env.PORT || 5555;
App.listen(PORT, () => {
  console.log(`Proxy Started @ Port ${PORT}`);
});
