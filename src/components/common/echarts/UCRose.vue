<!--
 * @Descripttion: 普通饼图
 * @version: 
 * @Author: zkc
 * @Date: 
 * @LastEditors: zkc
 * @LastEditTime: 2021-10-18 09:28:42
 * @input:  
   ieObj = {
         data: [
            { value: 335, name: "直接访问" },
            { value: 310, name: "邮件营销" },
            { value: 234, name: "联盟广告" },
            { value: 135, name: "视频广告" },
            { value: 1548, name: "搜索引擎" }
          ],
          color:['#eb2100', '#eb3600', '#d0570e',......];
          legend:boolean  是否显示图例
           name:""
      }
 * @out: no param
--> 
<template>
  <div ref="myChart" style="width: 100%;height: 100%"></div>
</template>
<script>
import echarts from "echarts";
import _ from "lodash";
export default {
  name: "UCRose",
  data() {
    return {
      charts: "",
      options:{
        name:"",
        toolbox:{},
        legend: true,
        data:[ { value: 335, name: "直接访问" },
            { value: 310, name: "邮件营销" },
            { value: 234, name: "联盟广告" },
            { value: 135, name: "视频广告" },
            { value: 1548, name: "搜索引擎" }],
        color:['#eb2100', '#eb3600', '#d0570e','#eb2165','#002100']
      },
      total:0
    };
  },

  methods: {
    initChart(options,) {
       if(!options){
        options = this.options;
      }
      let pieData = [];
      let legData = []; // 图列
      this.total = _.sumBy(options.data, o => {
        return o.value;
      });
      _.each(options.data, (o, k) => {
        legData.push(o.name);
        let n = k >= options.color.length ? k - options.color.length : k;
        pieData.push({
          value: o.value,
          name: o.name,
          itemStyle: {
            normal: {
              color: options.color[n]
            }
          }
        });
      });
      this.charts = echarts.init(this.$refs.myChart); // 获取echart对象
      let option = {
        tooltip: {
          show: false
        },
        legend: {
          show: false
        },
        toolbox: {
        
        },
         grid: {
          left: "20",
          right: "20",
          top: "20",
          containLabel: true
        },
        
        series: [
          {
            name: options.name,
            type: "pie",
            roseType: 'radius',
            clockWise: false,
            radius: ["25%", "55%"],
            center: ["50%", "50%"],
            labelLine: {
             normal: {
                    length: 10,
                    length2: 120,
                    lineStyle: {
                        color: '#333'
                    }
                }
            },
            itemStyle: {
              normal: {
                label: {
                  show: true,
                  align: "center",
                 formatter: params => {
                        return (
                            '{icon|●}{name|' + params.name + '}{value|' +
                            (params.value) + '}{percent|('+ params.percent.toFixed(1) +'%)}'
                        );
                    },
                    padding: [0, -130, 25, -130],
                    rich: {
                        color: '#333',
                        icon: {
                            fontSize: 14
                        },
                        name: {
                            fontSize: 12,
                            padding: [0, 5, 0, 5],
                            color: '#666666'
                        },
                        percent: {
                            color: '#333',
                            padding: [0, 5, 0, 0],
                        },
                        value: {
                            fontSize: 14,
                            fontWeight: 'bold',
                            color: '#333333'
                        }
                    },
                  position: "outside"
                }
              }
            },
            data: pieData
          }
        ]
      };
      if (options.toolbox) {
        option.toolbox = options.toolbox;
      }

       // 判断是否有lengend
      if (options.legend) {
        option.legend = {
          data: legData
        };
        option.grid.top = 30;
      } else {
        option.legend = {
          show: false
        };
        option.grid.top = 20;
      }
      
      this.charts.setOption(option);
      window.addEventListener(
        "resize",
        () => {
          this.charts.resize();
        },
        true
      );
    },
    // risize
    resize() {
      setTimeout(this.charts.resize, 1000);
    }
  },
  // 调用
  mounted() {
    this.initChart(this.options);
  }
};
</script>
<style>

</style>
