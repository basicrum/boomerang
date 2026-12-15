/* eslint-env node */
"use strict";

var assert = require("assert");
var getBasicrumRevision = require("../lib/basicrum-revision");

assert.strictEqual(getBasicrumRevision("basicrum.1"), 1);
assert.strictEqual(getBasicrumRevision("basicrum.2"), 2);
assert.strictEqual(getBasicrumRevision("basicrum.120"), 120);

["", "preview", "basicrum.0", "basicrum.01", "basicrum.1.rc", "basicrum.9007199254740993"].forEach(function(suffix) {
  assert.strictEqual(getBasicrumRevision(suffix), 0, suffix);
});
