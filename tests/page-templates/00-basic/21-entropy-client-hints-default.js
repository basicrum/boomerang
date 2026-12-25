/* eslint-env mocha */
/* global assert */

describe("e2e/00-basic/21-entropy-client-hints-default", function() {
  it("Should request high-entropy client hints by default", function() {
    assert.sameMembers(navigator.userAgentData.requestedHints, ["architecture", "model", "platformVersion"]);
  });

  it("Should include the returned hints on the beacon", function() {
    var beacon = BOOMR.plugins.TestFramework.lastBeacon();

    assert.strictEqual(beacon["ua.arch"], "test_arch");
    assert.strictEqual(beacon["ua.model"], "test_model");
    assert.strictEqual(beacon["ua.pltv"], "test_plat_v");
  });
});
