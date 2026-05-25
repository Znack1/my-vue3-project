<!--
 * @Descripttion: 普通饼图
 * @version: 
 * @Author: zkc
 * @Date: 
 * @LastEditors: zkc
 * @LastEditTime: 2021-10-16 17:03:35
 * @input:  
   ieObj = {
         data: [
            { value: 335, name: "直接访问" },
            { value: 310, name: "邮件营销" },
            { value: 234, cx: "联盟广告" },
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
  name: "UCProgressBar",
  data() {
    return {
      charts: "",
      options: {
          name: "",
          data: [ 
            {
              name: "一类",
              value: 612.5
            },
            {
              name: "二类",
              value: 548.7
            },
            {
              name: "三类",
              value: 300.2
            },
            {
              name: "四类",
              value: 300
            },
            {
              name: "五雷类",
              value: 300
            },
            {
              name: "劣五类",
              value: 300
            }
          ],
          color: [
            "rgba(54,170,255,0.4)",
            "rgba(54,170,255,0.1)",
            "rgba(54,170,255,1)"
          ]
        }
    };
  },


  methods: {
    initChart(options) {
      let idx = 0;
        if (!options) {
          options = this.options;
        } else {
          options.color = options.color.concat(this.options.color);
        }

      let yAxisData = options.data; // x轴
      
      let total = _.sumBy(options.data, "value");
      if(total== 0){
        total = 10;
      }
      let datas = [];
      let totals = [];
      _.each(options.data,(o,k)=>{
          datas.push(o.value);
          totals.push(total);
      })


      this.charts = echarts.init(this.$refs.myChart); // 获取echart对象
      let option = {
        xAxis: {
          max: total,
          splitLine: {
            show: false
          },
          axisLine: {
            show: false
          },
          axisLabel: {
            show: false
          },
          axisTick: {
            show: false
          }
        },
        grid: {
          left: 80,
          top: 10, // 设置条形图的边距
          right: 60,
          bottom: 10
        },
        yAxis: [
          {
            type: "category",
            inverse: false,
            data: yAxisData,
            axisLine: {
              show: false
            },
            axisTick: {
              show: false
            },
            axisLabel: {
              show: false
            }
          }
        ],
        series: [
          {
            // 内
            type: "bar",
            barWidth: 28,
            silent: true,
            itemStyle: {
              normal: {
                color: new echarts.graphic.LinearGradient(0, 0, 1, 0, [
                  {
                    offset: 0,
                    color: options.color[2 * idx]
                  },
                  {
                    offset: 1,
                    color: options.color[2 * idx + 1]
                  }
                ])
              }
            },
            label: {
              normal: {
                formatter: "{b}",
                textStyle: {
                  color: "#000",
                  fontSize: 20
                },
                position: "left",
                distance: 20, // 向右偏移位置
                show: true
              }
            },
            data: yAxisData,
            z: 1,
            animationEasing: "elasticOut"
          },

          {
            // 分隔
            type: "pictorialBar",
            itemStyle: {
              normal: {
                color: "#07314a"
              }
            },
            symbolRepeat: "fixed",
            symbolMargin: 2,
            symbol: "rect",
            symbolClip: true,
            symbolSize: [2, 28],

            symbolBoundingData: this.total,
            data: totals,
            z: 2,
            animationEasing: "elasticOut"
          },
          {
            // label
            type: "pictorialBar",
            symbolBoundingData: total,
            itemStyle: {
              normal: {
                color: "none"
              }
            },
            label: {
              normal: {
                formatter: params => {
                  let  text;
                  text =
                    "{f| " + params.data + "个}";
                  return text;
                },
                rich: {
                  f: {
                    color: "#ff0000"
                  }
                },
                position: "right",
                distance: 10, // 向右偏移位置
                show: true
              }
            },
            data: datas,
            z: 0
          }
        ]
      };


       // 工具条
      if (options.toolbox) {
        option.toolbox = options.toolbox;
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
    this.initChart(this.options)
  }
};
</script>
<style>

</style>
