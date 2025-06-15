/* eslint-env mocha */
/* global BOOMR_test,assert */

describe("e2e/21-continuity/34-keep-going-api-beacon", function() {
  var tf = BOOMR.plugins.TestFramework;
  var t = BOOMR_test;

  it("Should have sent two beacons", function(done) {
    this.timeout(15000);

    t.ensureBeaconCount(done, 2);
  });

  it("Should report Continuity data without TTI", function() {
    assert.equal(tf.beacons[0]["http.initiator"], "api_custom_metric");
    t.validateBasicrumContinuity(tf.beacons[1]);
  });
});
