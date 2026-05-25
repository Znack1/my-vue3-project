const { defineConfig } = require('@vue/cli-service')
const CopyWebpackPlugin = require('copy-webpack-plugin')
const webpack = require('webpack')
module.exports = defineConfig({
  transpileDependencies: true,
  lintOnSave: false,
    filenameHashing: false, // 生成的静态资源在它们的文件名中包含了 hash 以便更好的控制缓存 想要去除hash 值，置为false
    productionSourceMap: false, // 生产环境是否生成 sourceMap 文件
    publicPath: process.env.NODE_ENV == 'development' ? '/' : '/wlwyhtml/',
    outputDir: 'wlwyhtml',
    parallel: false,
    devServer: {
        host: "0.0.0.0",
        port: 9011, // 端口号
        https: false, // https:{type:Boolean}
        open: true, //配置自动启动预览器

        // 配置多个代理
        // proxy: {
        //   "/api": {
        //     target: "http://192.168.x.xxx:8090", // 要访问的接口域名
        //     ws: true, // 是否启用websockets
        //     changeOrigin: true, //开启代理：在本地会创建一个虚拟服务端，然后发送请求的数据，并同时接收请求的数据，这样服务端和服务端进行数据的交互就不会有跨域问题
        //     pathRewrite: {
        //       "^/api": "", //这里理解成用'/api'代替target里面的地址,比如我要调用'http://40.00.100.100:3002/user/add'，直接写'/api/user/add'即可
        //     },
        //   },
        // },
    },
    configureWebpack: {
        output: {
            sourcePrefix: ' ',
            libraryExport: 'default'
        },
        optimization: {
            // minimize: process.env.NODE_ENV === 'production' ? true : false,
            minimize: true,
        },
        amd: {
            toUrlUndefined: true,
        },
        resolve: {
            alias: {
                // '@': path.resolve('src'),

            },
        },
        plugins: [
            new webpack.ProvidePlugin({
                jQuery: "jquery",
                $: "jquery"
            })
        ],
    },
    chainWebpack (config) {
        config.plugin('html').tap((args) => { //标题
            args[0].title = '物联网云平台';
            return args;
        })
    },
})
