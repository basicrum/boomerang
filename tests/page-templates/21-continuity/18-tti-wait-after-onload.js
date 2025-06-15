/* eslint-env mocha */
/* global BOOMR_test,assert */

// globals from this test
Array.prototype.push.apply(BOOMR_test.addedGlobals, ["called"]);

describe("e2e/21-continuity/18-tti-wait-after-onload", function() {
  var tf = BOOMR.plugins.TestFramework;
  var t = BOOMR_test;

  it("Should have sent a single beacon validation", function(done) {
    t.validateBeaconWasSent(done);
  });

  it("Should report Continuity data without TTI", function() {
    t.validateBasicrumContinuity(tf.lastBeacon());
  });

  it("Should wait for the configured delay after onload", function() {
    assert.equal(window.called, 5);
    assert.operator(BOOMR_test.beaconTime - BOOMR_test.loadTime, ">=", 2950);
  });
});
