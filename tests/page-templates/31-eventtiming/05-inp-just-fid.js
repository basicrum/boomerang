/* eslint-env mocha */
/* global BOOMR_test,assert */

// globals from this test
Array.prototype.push.apply(BOOMR_test.addedGlobals, ["PerformanceEventTiming", "POs"]);

describe("e2e/31-eventtiming/05-inp-just-fid", function() {
  var tf = BOOMR.plugins.TestFramework;

  it("Should send page load and unload beacons", function() {
    assert.lengthOf(tf.beacons, 2);
  });

  it("Should ignore first-input entries for both incremental and final INP", function() {
    var fields = ["et.inp", "et.inp.inc"];
    var suffixes = ["", ".e", ".t", ".n", ".id", ".pt"];

    tf.beacons.forEach(function(beacon) {
      assert.isUndefined(beacon["et.fid"]);
      assert.isUndefined(beacon["et.e"]);

      fields.forEach(function(field) {
        suffixes.forEach(function(suffix) {
          assert.isUndefined(beacon[field + suffix], field + suffix);
        });
      });
    });
  });
});
