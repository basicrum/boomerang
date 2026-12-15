/* eslint-env mocha */
/* global BOOMR_test,assert */

describe("e2e/21-continuity/23-page-busy-partial", function() {
  var tf = BOOMR.plugins.TestFramework;
  var t = BOOMR_test;

  it("Should have sent a single beacon validation", function(done) {
    t.validateBeaconWasSent(done);
  });

  it("Should report Continuity data without Page Busy", function() {
    t.validateBasicRumContinuity(tf.lastBeacon());
  });
});
