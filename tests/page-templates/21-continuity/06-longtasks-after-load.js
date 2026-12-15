/* eslint-env mocha */
/* global BOOMR_test,assert */

describe("e2e/21-continuity/06-longtasks-after-load", function() {
  var tf = BOOMR.plugins.TestFramework;
  var t = BOOMR_test;

  it("Should have sent 2 beacons", function(done) {
    t.ensureBeaconCount(done, 2);
  });

  it("Should report Continuity data without Long Tasks", function() {
    t.validateBasicRumContinuity(tf.beacons[0]);
    t.validateBasicRumContinuity(tf.beacons[1]);
  });

  it("Should still report the frame rate timeline when requestAnimationFrame is supported", function() {
    if (!window.requestAnimationFrame) {
      return this.skip();
    }

    var b = tf.lastBeacon();

    assert.isDefined(b["c.t.fps"]);
    assert.operator(b["c.t.fps"].length, ">=", 1);
  });

  it("Should have last Continuity beacon time (c.lb) on the second beacon but not on the first", function() {
    var b1 = tf.beacons[0];
    var b2 = tf.beacons[1];

    // first beacon
    assert.isUndefined(b1["c.lb"]);

    // second beacon
    assert.isDefined(b2["c.lb"]);
    assert.closeTo(parseInt(b2["c.lb"], 36), BOOMR.now(), 10000);
  });
});
