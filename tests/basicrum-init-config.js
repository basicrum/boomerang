/* eslint-env node */
"use strict";

var assert = require("assert");
var fs = require("fs");
var vm = require("vm");
var initializer = fs.readFileSync(require.resolve("../plugins/basic-rum-init-config.js"), "utf8");

// BOOMR.window is the site window, even when the script runs inside the loader iframe.
function checkInit(site, expected) {
  var calls = [];
  var frame = {};

  vm.runInNewContext(initializer, {
    window: frame,
    BOOMR: {
      window: Object.freeze(site),
      init: function(config) {
        calls.push(config);
      }
    }
  });

  assert.strictEqual(calls.length, expected ? 1 : 0);
  assert.strictEqual(calls[0], expected);
  assert.deepStrictEqual(frame, {});
}

var current = { beacon_url: "/current" };
var legacy = { beacon_url: "/legacy" };

checkInit({ basicrumBoomerangConfig: current }, current);
checkInit({ basicRumBoomerangConfig: legacy });
checkInit({ basicrumBoomerangConfig: current, basicRumBoomerangConfig: legacy }, current);
checkInit({});
checkInit({ basicrumBoomerangConfig: null });
checkInit({ basicrumBoomerangConfig: null, basicRumBoomerangConfig: legacy });
checkInit({ basicrumBoomerangConfig: current, basicRumBoomerangConfig: null }, current);
