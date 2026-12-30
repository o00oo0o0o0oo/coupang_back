const defaultOrigin = 'https://port-0-coupang-back-my8ln1th7b4e145a.sel3.cloudtype.app';

module.exports = (process.env.SERVER_ORIGIN || defaultOrigin).replace(/\/+$/, '');
