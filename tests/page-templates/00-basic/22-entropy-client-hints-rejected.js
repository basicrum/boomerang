/* eslint-env mocha */
/* global BOOMR_test,assert */

describe("e2e/00-basic/22-entropy-client-hints-rejected", function() {
  var tf = BOOMR.plugins.TestFramework;
  var unhandled = false;

  if (window.PromiseRejectionEvent) {
    window.addEventListener("unhandledrejection", function(event) {
      if (event.reason === navigator.userAgentData.rejection) {
        unhandled = true;
      }
    });
  }

  it("Should handle the rejected getHighEntropyValues() promise", function() {
    if (!window.PromiseRejectionEvent) {
      return this.skip();
    }

    assert.isFalse(unhandled);
  });

  it("Should send one page load beacon without high-entropy Client Hints when the request rejects", function() {
    if (!window.Promise) {
      return this.skip();
    }

    assert.sameMembers(navigator.userAgentData.requestedHints, ["architecture", "model", "platformVersion"]);
    assert.strictEqual(tf.beaconCount(), 1);

    var beacon = tf.lastBeacon();

    assert.isFalse("ua.arch" in beacon);
    assert.isFalse("ua.model" in beacon);
    assert.isFalse("ua.pltv" in beacon);

    if (BOOMR_test.isResourceTimingSupported()) {
      assert.isNotNull(BOOMR_test.findResourceTimingBeacon());
    }
  });
});
