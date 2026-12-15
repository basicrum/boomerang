/* eslint-env mocha */
/* global BOOMR_test,assert */

// globals from this test
Array.prototype.push.apply(BOOMR_test.addedGlobals, ["PerformanceEventTiming", "POs", "EVENT_TYPES"]);

describe("e2e/31-eventtiming/00-basic", function() {
  var tf = BOOMR.plugins.TestFramework;

  it("Should have sent a beacon", function() {
    assert.isTrue(tf.fired_onbeacon);
  });

  it("Should have included raw events (et.e) on the beacon", function() {
    if (BOOMR.utils.Compression && BOOMR.utils.Compression.jsUrl) {
      // Keep ordinary events, ignoring the separate first-input entry.
      assert.notInclude(tf.lastBeacon()["et.e"], "~fi~1");
      assert.include(tf.lastBeacon()["et.e"], "~(c~0~d~'1f~i~'2t~n~0~p~'1e~s~'rt)");
    }
    else {
      assert.isDefined(tf.lastBeacon()["et.e"]);
    }
  });

  it("Should have included a map for each event in the events list (et.e) on the beacon", function() {
    if (BOOMR.utils.Compression && BOOMR.utils.Compression.jsUrl) {
      for (var eventName in window.EVENT_TYPES) {
        assert.include(tf.lastBeacon()["et.e"], "n~" + window.EVENT_TYPES[eventName]);
      }
    }
    else {
      assert.isDefined(tf.lastBeacon()["et.e"]);
    }
  });

  it("Should omit First Input Delay (et.fid)", function() {
    assert.isUndefined(tf.lastBeacon()["et.fid"]);
  });

  it("Should not derive Time to First Interaction from a first-input entry", function() {
    assert.isUndefined(tf.lastBeacon()["c.ttfi"]);
  });
});
