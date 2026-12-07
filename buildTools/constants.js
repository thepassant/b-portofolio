const protocol = process.env.HTTPS?.trim() === 'true' ? 'https' : 'http',
  openInBrowser = process.env.BROWSER?.trim() !== 'none';

module.exports = {
  port: 3000,
  protocol,
  devServer: `${protocol}://localhost`,
  openInBrowser,
  jestDirectory: 'jest',
  rootDirectory: 'src',
  buildToolsDirectory: 'buildTools',
  publicDirectory: 'public',
  outputDirectory: 'dist',
  environmentsDirectory: 'environments',
  jsSubDirectory: 'js/',
  cssSubDirectory: 'css/',
  isCssModules: false,
  //used for the PWA manifest (background & theme colors)
  themeColor: '#0a1030',
  metaInfo: {
    //displayed in search engines at the top of URL
    siteName: 'Bassant Ahmed | Portfolio',
    //max 60 (recommended)
    title: 'Bassant Ahmed | Software Engineer & AI Builder',
    //max 150 (recommended)
    description:
      'Bassant Ahmed is an Egyptian backend & AI engineer based in Nicosia, Cyprus, working with C#/.NET, Python, RAG and agents.',
    keywords:
      'Bassant Ahmed, software engineer, Egyptian software engineer, backend engineer, .NET, C#, Python, AI engineer, RAG, Cyprus, Nicosia, portfolio',
    twitterCardType: 'summary_large_image', //summary - summary_large_image - app
  },
};
