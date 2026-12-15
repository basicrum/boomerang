/* eslint-env node */
"use strict";

module.exports = function getBasicrumRevision(suffix) {
  var match = /^basicrum\.([1-9][0-9]*)$/.exec(suffix);
  var revision = match && Number(match[1]);

  return Number.isSafeInteger(revision) ? revision : 0;
};
