const { merge } = require('webpack-merge');
const common = require('./webpack.common.js');
const HtmlWebpackPlugin = require('html-webpack-plugin');
const CopyPlugin = require('copy-webpack-plugin');

module.exports = merge(common, {
  mode: 'production',
  plugins: [
    new HtmlWebpackPlugin({
      template: './index.html',
      inject: false,
    }),
    new CopyPlugin({
      patterns: [
        { from: 'assets', to: 'assets', globOptions: { ignore: ['**/.DS_Store'] } },
        { from: 'tickets', to: 'tickets' },
        { from: 'midwinter', to: 'midwinter' },
        { from: 'js/vendor', to: 'js/vendor' },
        { from: 'styles.css' },
        { from: 'favicon*.png' },
        { from: 'android-chrome-*.png' },
        { from: 'apple-touch-icon.png' },
        { from: 'favicon.ico' },
        { from: 'robots.txt' },
        { from: '404.html' },
        { from: 'site.webmanifest' },
      ],
    }),
  ],
});
