/* eslint-env mocha */
/* global assert */

describe("e2e/00-basic/20-entropy-client-hints-false", function() {
  var tf = BOOMR.plugins.TestFramework;

  it("Should have sent a beacon", function() {
    // ensure we fired a beacon ('beacon')
    assert.isTrue(tf.fired_onbeacon);
  });

  it("Should not request high-entropy client hints when disabled", function() {
    assert.isUndefined(navigator.userAgentData.requestedHints);
  });

  it("Should NOT have set properties architecture, model, and platformVersion", function() {
    assert.isUndefined(tf.lastBeacon()["ua.arch"]);
    assert.isUndefined(tf.lastBeacon()["ua.model"]);
    assert.isUndefined(tf.lastBeacon()["ua.pltv"]);
  });
});
