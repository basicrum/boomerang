/* eslint-env mocha */
/* global BOOMR,BOOMR_test,assert */

describe("e2e/25-cookie/18-auto-domain", function() {
  var first, second, cookie, frame;

  before(function(done) {
    first = BOOMR.plugins.TestFramework.lastBeacon();
    cookie = BOOMR.utils.getSubCookies(BOOMR.utils.getRawCookie("RT"));

    // Load a new copy of Boomerang without clearing the first page's cookie.
    frame = document.createElement("iframe");
    frame.onload = function() {
      var next = frame.contentWindow.BOOMR;

      next.subscribe("beacon", function(data) {
        if (!second && !data.early && !data["http.initiator"]) {
          second = data;
          done();
        }
      });

      next.init(BOOMR_test.CONFIG_DEFAULTS);
    };

    frame.src = "support/second-page.html";
    document.body.appendChild(frame);
  });

  after(function() {
    document.body.removeChild(frame);
  });

  it("Should resolve the domain and clean up before plugins initialize", function() {
    var observer = BOOMR.plugins.DomainObserver;

    assert.isFalse(observer.hasProbe);
    assert.equal(observer.domain, BOOMR.session.domain);

    if (location.hostname === "www.example.co.uk") {
      assert.equal(observer.domain, "example.co.uk");
    }
  });

  it("Should store the accepted domain in the first RT cookie", function() {
    assert.isObject(cookie);
    assert.equal(cookie.dm, BOOMR.session.domain);
  });

  it("Should keep the session ID and increment the page count", function() {
    assert.isString(first["rt.si"]);
    assert.isTrue(first["rt.si"].length > 0);
    assert.equal(first["rt.sl"], 1);
    assert.equal(second["rt.si"], first["rt.si"]);
    assert.equal(second["rt.sl"], 2);
  });
});
