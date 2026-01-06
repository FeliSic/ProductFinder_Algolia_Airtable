// airtable_algolia.js
const Airtable = require("airtable");
const { algoliasearch } = require("algoliasearch");
require("dotenv").config();

Airtable.configure({
  endpointUrl: "https://api.airtable.com",
  apiKey: process.env.PAT_KEY_AIRTABLE,
});

const base = Airtable.base(process.env.BASE_ID_AIRTABLE);

const client = algoliasearch(
  process.env.ALGOLIA_APP_ID,
  process.env.ALGOLIA_ADMIN_API_KEY
);

module.exports = { base, client }; // ✅ API nueva de Algolia v5 - exportar client
