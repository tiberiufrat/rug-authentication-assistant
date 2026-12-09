'use strict';

import browser from './browser';

// Open configuration window after installation
browser.runtime.onInstalled.addListener(({ reason }) => {
  if (reason === 'install') {
    browser.tabs.create({
      url: 'https://sites.google.com/view/rug-authentication-assistant/#h.yn4h1kab0otd',
    });
  }
});
