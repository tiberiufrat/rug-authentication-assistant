'use strict';

const { merge } = require('webpack-merge');

const common = require('./webpack.common.js');
const PATHS = require('./paths');

// Merge webpack configuration files
const config = (env, argv) => {
  const browser = env && env.browser === 'firefox' ? 'firefox' : 'chrome';

  return merge(common(browser), {
    entry: {
      popup: PATHS.src + '/popup.js',
      contentScript: PATHS.src + '/contentScript.js',
      background: PATHS.src + '/background.js',
    },
    devtool: argv.mode === 'production' ? false : 'source-map',
    experiments: {
      topLevelAwait: true
    }
  });
};

module.exports = config;
