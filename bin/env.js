const argv = require('minimist')(process.argv.slice(2));

let envFlags = Array.isArray(argv.env) ? argv.env : [argv.env].filter(Boolean);

envFlags = envFlags.map((flag) => flag.toLowerCase());

const isFree = envFlags.includes('free');

const ENV = {
	FREE: isFree,
	PRO: !isFree,
};

module.exports = ENV;
