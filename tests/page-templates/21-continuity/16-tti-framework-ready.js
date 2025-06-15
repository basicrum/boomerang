/* eslint-env mocha */
/* global BOOMR_test,assert */

describe("e2e/21-continuity/16-tti-framework-ready", function() {
  var tf = BOOMR.plugins.TestFramework;
  var t = BOOMR_test;

  it("Should have sent a single beacon validation", function(done) {
    t.validateBeaconWasSent(done);
  });

  it("Should report Continuity data without TTI", function() {
    t.validateBasicrumContinuity(tf.lastBeacon());
  });

  it("Should ignore ttiWaitForFrameworkReady without exposing frameworkReady", function() {
    assert.isUndefined(BOOMR.plugins.Continuity.frameworkReady);
  });
});
