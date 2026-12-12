
module.exports = {
  default: {
    paths: ["features/**/*.feature"],

    requireModule: ["ts-node/register"],

    require: [
      "src/support/**/*.ts",
      "src/steps/**/*.ts"
    ],

    format: [
      "progress",
      "json:reports/cucumber-report.json"
    ],

    formatOptions: {
      snippetInterface: "async-await"
    },

    parallel: 1,

    retry: 0,

    publishQuiet: true
  }
};