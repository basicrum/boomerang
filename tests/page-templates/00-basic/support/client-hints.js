Object.defineProperty(window.navigator, "userAgentData", {
  value: {
    testOverride: true,
    getHighEntropyValues: function(hints) {
      this.requestedHints = hints;

      if (this.rejection) {
        return window.Promise.reject(this.rejection);
      }

      // Resolve successful requests synchronously so they do not depend on beacon timing.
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
