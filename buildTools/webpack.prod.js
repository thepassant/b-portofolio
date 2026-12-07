process.env.NODE_ENV = 'production';

// the following 2 lines is to merge common webpack configurations with this file
const { merge } = require('webpack-merge'),
  common = require('./webpack.common.js'),
  //plugins
  MiniCssExtractPlugin = require('mini-css-extract-plugin'),
  CssMinimizerPlugin = require('css-minimizer-webpack-plugin'),
  TerserJSPlugin = require('terser-webpack-plugin'),
  { CleanWebpackPlugin } = require('clean-webpack-plugin'),
  CopyPlugin = require('copy-webpack-plugin'),
  Dotenv = require('dotenv-webpack'),
  /* PLOP_INJECT_PWA_IMPORTS */
  { InjectManifest } = require('workbox-webpack-plugin'),
  WebpackPwaManifest = require('webpack-pwa-manifest'),
  //constants
  { cssSubDirectory, metaInfo, themeColor } = require('./constants'),
  {
    envProductionPath,
    /* PLOP_INJECT_PWA_PATH_IMPORTS */
    swSourcePath,
    swIconPath,
  } = require('./paths'),
  //helpers
  { getDirectoryDirectories, getDirectoryFiles } = require('./helpers');

module.exports = (env, options) => {
  const containedDirectoriesInPublicDirectory = getDirectoryDirectories('public'),
    containedDirectoriesInAssetsDirectory = getDirectoryDirectories('public/assets'),
    containedFilesInPublicDirectory = getDirectoryFiles('public'),
    containedFilesInAssetsDirectory = getDirectoryFiles('public/assets'),
    inPublicOtherDirectories = containedDirectoriesInPublicDirectory.filter(
      (el) => el !== 'assets'
    ),
    inAssetsOtherDirectories = containedDirectoriesInAssetsDirectory.filter(
      (el) => el !== 'fonts' && el !== 'images'
    ),
    inPublicOtherFiles = containedFilesInPublicDirectory.filter((el) => el !== 'index.html');

  return merge(common(env, options), {
    performance: {
      hints: false,
      maxEntrypointSize: 512 * 1024,
      maxAssetSize: 512 * 1024,
    },
    optimization: {
      minimize: true,
      minimizer: [
        // minify the bundled js files (note: it's used by default in webpack5, but we are modifying the options)
        new TerserJSPlugin({
          extractComments: false,
          parallel: true,
          // https://github.com/webpack-contrib/terser-webpack-plugin#terseroptions
          terserOptions: {
            parse: {
              ecma: 2020,
            },
            compress: {
              warnings: false,
              // Disabled because of an issue with Uglify breaking seemingly valid code
              comparisons: false,
              // Disabled because of an issue with Terser breaking valid code
              inline: 2,
              drop_console: true,
            },
            output: {
              comments: false,
              // Turned on because emoji and regex is not minified properly using default
              ascii_only: true,
            },
          },
        }),
        //optimize and minify CSS
        new CssMinimizerPlugin(),
      ],
    },
    plugins: [
      // Removes/cleans build folders and unused assets when rebuilding
      new CleanWebpackPlugin(),
      // used to extract styles into separated stylesheet
      new MiniCssExtractPlugin({
        // used for main styles file
        filename: cssSubDirectory + '[name].[contenthash:8].css',
        // used for the lazy loaded component
        chunkFilename: cssSubDirectory + '[id].[contenthash:8].css',
      }),
      new Dotenv({
        path: envProductionPath,
        systemvars: true, //Set to true if you would rather load all system variables as well (useful for CI purposes)
      }),
      new CopyPlugin({
        patterns: [
          ...(inPublicOtherDirectories.length > 0 ||
          inAssetsOtherDirectories.length > 0 ||
          inPublicOtherFiles.length > 0 ||
          containedFilesInAssetsDirectory.length > 0
            ? [
                {
                  from: `public`,
                  globOptions: {
                    ignore: [
                      //ignore __index.html__ file because it's injected using __HtmlWebpackPlugin__
                      '**/index.html',
                      //ignore images and fonts directory in public directory because it's handled using __asset/resource__ module
                      '**/public/assets/images/**/*',
                      '**/public/assets/fonts/**/*',
                    ],
                  },
                  to: '',
                },
              ]
            : []),
          //copy the Cloudflare _headers file from /cloudflare to /dist
          { from: 'cloudflare', to: '' },
        ],
      }),
      /* PLOP_INJECT_PWA_PLUGINS */
      new WebpackPwaManifest({
        filename: 'manifest.webmanifest',
        background_color: themeColor,
        theme_color: themeColor,
        display: 'standalone',
        scope: '/',
        start_url: '/',
        id: '/',
        orientation: 'any',
        name: metaInfo.siteName,
        short_name: 'Bassant',
        description: metaInfo.description,
        categories: ['technology', 'portfolio'],
        icons: [
          {
            src: swIconPath('assets/images/pwa/icon-192x192.png'),
            sizes: '192x192',
            type: 'image/png',
            purpose: 'maskable',
            destination: 'assets/images/pwa',
            ios: true,
          },
          {
            src: swIconPath('assets/images/pwa/icon-256x256.png'),
            sizes: '256x256',
            type: 'image/png',
            destination: 'assets/images/pwa',
          },
          {
            src: swIconPath('assets/images/pwa/icon-384x384.png'),
            sizes: '384x384',
            type: 'image/png',
            destination: 'assets/images/pwa',
          },
          {
            src: swIconPath('assets/images/pwa/icon-512x512.png'),
            sizes: '512x512',
            type: 'image/png',
            purpose: 'any',
            destination: 'assets/images/pwa',
          },
        ],
      }),
      new InjectManifest({
        //this is the source of your service worker setup
        swSrc: swSourcePath,
        dontCacheBustURLsMatching: /\.[0-9a-f]{8}\./,
        // Bump up the default maximum size (2mb) to (5mb) that's precached,
        // to make lazy-loading failure scenarios less likely.
        maximumFileSizeToCacheInBytes: 5 * 1024 * 1024,
        //this is the output name of your service worker file
        swDest: 'serviceWorker.js',
        //the Cloudflare _headers file is not a web asset, so it must not be precached
        exclude: ['_headers'],
      }),
    ],
  });
};
