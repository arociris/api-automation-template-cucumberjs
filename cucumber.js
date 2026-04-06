module.exports = {
  default: {
    require: ["src/support/hooks.js", "src/steps/**/*.js"],
    format: ["progress", "allure-cucumberjs/reporter"],
    paths: ["src/features/**/*.feature"],
    strict: true
  }
}
