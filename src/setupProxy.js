const { handleMarketingAgent } = require("../server/marketingAgent");

module.exports = function setupProxy(app) {
  app.post("/api/marketing-agent", (req, res) => {
    let raw = "";
    req.on("data", (chunk) => {
      raw += chunk;
      if (raw.length > 32000) req.destroy();
    });
    req.on("end", async () => {
      try {
        const body = raw ? JSON.parse(raw) : {};
        const result = await handleMarketingAgent(body);
        res.status(result.status).json(result.body);
      } catch (error) {
        res.status(500).json({
          error: "The marketing agent could not finish that request.",
        });
      }
    });
  });
};
