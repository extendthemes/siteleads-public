const webpackFactory = require('./bin/webpack.base');

module.exports = webpackFactory({
	'admin-pages': './src/admin-pages/index.js',
	'frontend/widgets': './src/features/widgets/frontend/index.js',
});
