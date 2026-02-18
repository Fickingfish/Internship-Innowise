const path = require('path');
const fs = require('fs');
const HtmlWebpackPlugin = require('html-webpack-plugin');
const CopyWebpackPlugin = require('copy-webpack-plugin');

module.exports = (_env, argv) => {
  const isProd = argv.mode === 'production';

  return {
    target: 'web',
    entry: {
      styles: path.resolve(__dirname, 'src', 'styles-entry.js'),
      main: path.resolve(__dirname, 'src', 'main.js')
    },
    output: {
      path: path.resolve(__dirname, 'dist'),
      filename: '[name].js',
      clean: true,
      // Keep relative paths so dist/index.html works when opened as a static file.
      publicPath: ''
    },
    devtool: isProd ? false : 'source-map',
    optimization: {
      splitChunks: false,
      runtimeChunk: false
    },
    plugins: [
      new HtmlWebpackPlugin({
        template: path.resolve(__dirname, 'index.html'),
        inject: false,
        minify: isProd
          ? {
              collapseWhitespace: true,
              removeComments: true,
              removeRedundantAttributes: true,
              useShortDoctype: true
            }
          : false
      }),
      new CopyWebpackPlugin({
        patterns: [
          {
            from: path.resolve(__dirname, 'public', 'assets'),
            to: path.resolve(__dirname, 'dist', 'assets'),
            noErrorOnMissing: true
          }
        ]
      })
    ],
    resolve: {
      extensions: ['.js']
    },
    devServer: {
      static: {
        directory: path.resolve(__dirname, 'dist')
      },
      compress: true,
      port: 5173,
      open: true,
      hot: true,
      client: {
        overlay: true
      },
    },
    module: {
      rules: [
        {
          test: /\.js$/,
          exclude: /node_modules/,
          use: []
        }
      ]
    }
  };
};