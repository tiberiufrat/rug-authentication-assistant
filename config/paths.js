'use strict';

const path = require('path');

const PATHS = {
  src: path.resolve(__dirname, '../src'),
  build: path.resolve(__dirname, '../build'),
  buildFirefox: path.resolve(__dirname, '../build-firefox'),
};

module.exports = PATHS;
