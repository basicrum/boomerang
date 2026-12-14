/* eslint-env mocha */
/* global BOOMR_test,assert */

describe("e2e/30-same-site-cookie/10-strict-secure-attribute-in-current-window", function() {
  var descriptor = Object.getOwnPropertyDescriptor(Document.prototype, "cookie");
  var firstRTCookie;

  // Capture the first RT write before init finishes. Reading document.cookie omits the attributes.
  Object.defineProperty(document, "cookie", {
    configurable: true,
    get: descriptor.get,
    set: function(value) {
      if (value.indexOf("RT=") === 0) {
        firstRTCookie = value.split("; ");

        // Restore the native accessor for subsequent writes.
        delete document.cookie;
      }

      descriptor.set.call(this, value);
    }
  });

  it("Should use SameSite=Strict on the first RT cookie write", function() {
    assert.include(firstRTCookie, "SameSite=Strict");
  });

  it("Should set Secure on the first RT cookie write only over HTTPS", function() {
    assert.equal(firstRTCookie.indexOf("Secure") !== -1, location.protocol === "https:");
  });

  it("Created RT Cookie with SameSite=Strict", function() {
    var cookie = BOOMR.utils.getSubCookies(BOOMR.utils.getCookie("RT"));

    assert.isDefined(cookie.si, "Session id read");
  });
});
