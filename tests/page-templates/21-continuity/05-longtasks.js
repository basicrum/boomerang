/* eslint-env mocha */
/* global BOOMR_test,assert */

describe("e2e/21-continuity/05-longtasks", function() {
  var tf = BOOMR.plugins.TestFramework;
  var t = BOOMR_test;

  it("Should have sent a single beacon validation", function(done) {
    t.validateBeaconWasSent(done);
  });

  it("Should report Continuity data without Long Tasks", function() {
    t.validateBasicrumContinuity(tf.lastBeacon());
  });

  it("Should still report the frame rate timeline when requestAnimationFrame is supported", function() {
    if (!window.requestAnimationFrame) {
      return this.skip();
    }

    var b = tf.lastBeacon();

    assert.isDefined(b["c.t.fps"]);
    assert.operator(b["c.t.fps"].length, ">=", 1);
  });
});
