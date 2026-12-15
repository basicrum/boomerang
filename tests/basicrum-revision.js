/* eslint-env mocha */
/* global chai */

describe("Basicrum release build", function() {
  var assert = chai.assert;

  it("Should keep the upstream cutting-edge version", function() {
    assert.strictEqual(BOOMR.version, "1.850.60");
    assert.strictEqual(BOOMR.getVersion(), "1.850.60");
    assert.strictEqual(BOOMR.basicrumRevision, 2);
  });

  it("Should encode the original build revision in the beacon version", function() {
    var body;

    BOOMR.basicrumRevision = 999;

    BOOMR.sendXhrPostBeacon = function(xhr, params) {
      body = params;
    };

    BOOMR.init({
      beacon_url: "/beacon",
      beacon_type: "POST",
      beacon_disable_sendbeacon: true
    });
    BOOMR.page_ready();
    BOOMR.real_sendBeacon();

    assert.include(body.split("&"), "v=1.850.60%2Bbasicrum.2");
    assert.notMatch(body, /(^|&)(brum_rev|v\.c)=/);
  });
});
