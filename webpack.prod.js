const path = require('path');
const { merge } = require('webpack-merge');
const { CleanWebpackPlugin } = require('clean-webpack-plugin');
const MiniCssExtractPlugin = require('mini-css-extract-plugin');
const common = require('./webpack.common');

module.exports = merge(common, {
  mode: 'production',
  output: {
    filename: 'main.[contenthash].js',
    path: path.resolve(__dirname, 'build'),
    // Relative URLs so the built site works at https://sugarydev.github.io/
    publicPath: './',
  },
  plugins: [
    new MiniCssExtractPlugin({
      filename: 'main.[contenthash].css',
    }),
    {
      apply(compiler) {
        compiler.hooks.afterEmit.tap('WriteNoJekyll', () => {
          require('fs').writeFileSync(path.join(__dirname, 'build', '.nojekyll'), '');
        });
      },
    },
    new CleanWebpackPlugin({
      cleanAfterEveryBuildPatterns: ['build'],
    }),
  ],
  module: {
    rules: [
      {
        test: /\.scss$/,
        use: [
          {
            loader: MiniCssExtractPlugin.loader,
            options: {
              publicPath: '',
            },
          },
          'css-loader',
          'sass-loader',
        ],
      },
    ],
  },
});
