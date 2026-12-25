/* eslint-env mocha */
/* global BOOMR_test,assert */

describe("e2e/25-cookie/19-referrer-after-click", function() {
  var frame,
      pages = [];

  before(function(done) {
    // Navigate the same frame so each document reads the preceding page's RT cookie.
    frame = document.createElement("iframe");

    frame.onload = function() {
      var doc = frame.contentDocument;
      var boomr = frame.contentWindow.BOOMR;

      boomr.subscribe("beacon", function(data) {
        var link, mouseup, cookie;

        if (data.early || data["rt.quit"] !== undefined || data["http.initiator"]) {
          return;
        }

        pages.push({ url: doc.URL, referrer: data.r });

        if (pages.length === 3) {
          done();

          return;
        }

        link = doc.createElement("a");
        link.href = "?page=" + (pages.length + 1);
        doc.body.appendChild(link);

        // click() follows the link but doesn't fire the mouseup that RT listens for.
        mouseup = doc.createEvent("MouseEvents");
        mouseup.initEvent("mouseup", true, true);
        link.dispatchEvent(mouseup);
        cookie = boomr.utils.getSubCookies(boomr.utils.getRawCookie("RT"));
        pages[pages.length - 1].next = cookie && cookie.nu;
        link.click();
      });

      boomr.init(BOOMR_test.CONFIG_DEFAULTS);
    };

    frame.src = "support/second-page.html?page=1";
    document.body.appendChild(frame);
  });

  after(function() {
    document.body.removeChild(frame);
  });

  it("Should send the previous page as the referrer after a link click", function() {
    assert.equal(pages[0].next, BOOMR_test.hashString(pages[1].url));
    assert.equal(pages[1].referrer, pages[0].url);
  });

  it("Should send the new referrer after a second link click", function() {
    assert.equal(pages[1].next, BOOMR_test.hashString(pages[2].url));
    assert.equal(pages[2].referrer, pages[1].url);
  });
});
