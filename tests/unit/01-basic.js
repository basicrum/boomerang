/* eslint-env mocha */
/* global chai */

describe("BOOMR exports", function() {
  var assert = chai.assert;

  it("Should have an existing BOOMR object", function() {
    assert.isObject(BOOMR);
  });

  it("Should have an existing BOOMR.utils object", function() {
    assert.isObject(BOOMR.utils);
  });

  if (BOOMR.plugins.AutoXHR || BOOMR.plugins.Errors) {
    it("Should include the native override helper for AutoXHR and Errors", function() {
      assert.isFunction(BOOMR.utils.overwriteNative);
    });
  }

  if (BOOMR.plugins.AutoXHR) {
    it("Should include the resource timing helper for AutoXHR", function() {
      assert.isFunction(BOOMR.getResourceTiming);
    });
  }

  it("Should have an existing BOOMR.version String", function() {
    assert.isString(BOOMR.version);
  });

  it("Should use the build version for the internal version", function() {
    assert.strictEqual(BOOMR.getVersion(), BOOMR.version);
    assert.notInclude(BOOMR.getVersion(), "%boomerang_version%");
  });

  it("Should include the Basicrum revision in the build version", function() {
    assert.match(BOOMR.version, /^\d+\.\d+\.\d+\+basicrum\.[1-9]\d*$/);
  });

  it("Should have an existing BOOMR.session Object", function() {
    assert.isObject(BOOMR.session);
  });

  it("Should have an existing BOOMR.init() Function", function() {
    assert.isFunction(BOOMR.init);
  });

  it("Should have an existing BOOMR.plugins Object", function(){
    assert.isObject(BOOMR.plugins);
  });

  it("Should have an existing BOOMR.url value", function(){
    assert.isString(BOOMR.url);
  });
});
