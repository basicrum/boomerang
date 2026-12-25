// Resolve synchronously so these tests do not depend on browser support or beacon timing.
Object.defineProperty(window.navigator, "userAgentData", {
  value: {
    testOverride: true,
    getHighEntropyValues: function(hints) {
      this.requestedHints = hints;

      return {
        then: function(callback) {
          callback({
            architecture: "test_arch",
            model: "test_model",
            platformVersion: "test_plat_v"
          });
        }
      };
    }
  }
});
