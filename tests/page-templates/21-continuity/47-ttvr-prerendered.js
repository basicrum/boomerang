/* eslint-env mocha */
/* global BOOMR_test,assert */

describe("e2e/21-continuity/47-ttvr-prerendered", function() {
  var tf = BOOMR.plugins.TestFramework;
  var t = BOOMR_test;

  it("Should have sent a single beacon validation", function(done) {
    t.validateBeaconWasSent(done);
  });

  it("Should report Continuity data without TTI", function() {
    t.validateBasicRumContinuity(tf.lastBeacon());
  });
});
