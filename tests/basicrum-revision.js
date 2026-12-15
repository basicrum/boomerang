/* eslint-env mocha */
/* global chai */

describe("Basicrum release build", function() {
  var assert = chai.assert;
  var expected = window.__karma__.config.expectedRevision;

  function checkRevision(object, key) {
    if (expected) {
      assert.strictEqual(object[key], Number(expected));
    }
    else {
      assert.notProperty(object, key);
    }
  }

  it("Should keep the upstream cutting-edge version", function() {
    assert.strictEqual(BOOMR.version, "1.850.60");
    assert.strictEqual(BOOMR.getVersion(), "1.850.60");
  });

  it("Should expose the Basicrum revision only for a versioned build", function() {
    checkRevision(BOOMR, "basicrumRevision");
  });

  it("Should send the build revision even if the public property changes", function() {
    var beacon;

    BOOMR.basicrumRevision = 999;

    BOOMR.sendBeaconData = function(data) {
      beacon = data;
    };

    BOOMR.init({});
    BOOMR.page_ready();
    BOOMR.real_sendBeacon();

    assert.strictEqual(beacon.v, "1.850.60");
    assert.notProperty(beacon, "v.c");
    checkRevision(beacon, "brum_rev");
  });
});
