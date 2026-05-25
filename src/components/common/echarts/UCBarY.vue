<!--
 * @Descripttion:  echart line组件
 * @version: 1.0
 * @Author: zkc
 * @Date: 2021-10-11 14:41:12
 * @LastEditors: zkc
 * @LastEditTime: 2023-01-15 00:31:17
 * @input: 
   数据类型obj : pieObj = {
        legend: false,  //是否显示图例
          toolbox: {},
          name: "",
          data: [
            { value: 3353, name: "兰州市", type: "" },
            { value: 3210, name: "嘉峪关市", type: "" },
            { value: 2234, name: "金昌市", type: "" },
            { value: 1135, name: "白银市", type: "" },
            { value: 1548, name: "天水市", type: "" },
            { value: 3355, name: "武威市", type: "" },
            { value: 6310, name: "张掖市", type: "" },
            { value: 3234, name: "平凉市", type: "" },
            { value: 2135, name: "酒泉市", type: "" },
            { value: 1548, name: "庆阳市", type: "" }
          ],
          color: [
            "#1791FF",
            "#66B5FF",
            "#42D9C7",
            "#30C25B",
            "#6EDB8F",
            "#FBCD13",
            "#E6965C ",
            "#748BE6 ",
            "#8643E0 ",
            "#A877ED"
          ]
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
  name: "UCBarY",
  data() {
    return {
      charts: "",
      options:{
          legend: false,  //是否显示图例
          toolbox: {},
          name: "",
          data: [
            { value: 3353, name: "兰州市", type: "" },
            { value: 3210, name: "嘉峪关市", type: "" },
            { value: 2234, name: "金昌市", type: "" },
            { value: 1135, name: "白银市", type: "" },
            { value: 1548, name: "天水市", type: "" },
            { value: 3355, name: "武威市", type: "" },
            { value: 6310, name: "张掖市", type: "" },
            { value: 3234, name: "平凉市", type: "" },
            { value: 2135, name: "酒泉市", type: "" },
            { value: 1548, name: "庆阳市", type: "" }
          ],
          color: [
            "#1791FF",
            "#66B5FF",
            "#42D9C7",
            "#30C25B",
            "#6EDB8F",
            "#FBCD13",
            "#E6965C ",
            "#748BE6 ",
            "#8643E0 ",
            "#A877ED"
          ]
        }
    };
  },

  methods: {
    initChart(options) {
      if (!options) {
        options = this.options;
      } else {
        options.color = options.color.concat(this.options.color);
      }
      let data = {};
      let yAxisData = []; // x轴
      let serObj = [];
      let legend = [];
      // 获取legend
      let groupByType = _.groupBy(options.data, "type");
      _.each(groupByType, (item, key) => {
        legend.push(key);
      });

      let groupByName = _.groupBy(options.data, "name");
      // 获取数据
      _.each(groupByName, (o, k) => {
        yAxisData.push(k);

      // 缺失数据情况补0
        _.each(legend, (leg, index) => {
          if (!data[leg]) {
            data[leg] = [];
          }
          let keyValue = _.find(o, { type: leg });
          if (keyValue) {
            data[leg].push(keyValue.value);
          }else{
            data[leg].push(0);
          }
        });
      });
      // 获取ser对象
      let idx = 0;
      _.each(data, (p, q) => {
        serObj.push({
          name: q,
          type: "bar",
          barMaxWidth: "30px",
          label: {
            normal: {
              show: true,
              color: "#323232",
              position: "right"
            }
          },
          itemStyle: {
            normal: {
              color: function(params) {
                return {
                  type: "linear",
                  colorStops: [
                    {
                      offset: 0,
                      color: options.color[params.seriesIndex * 2]
                    },
                    {
                      offset: 1,
                      color: options.color[params.seriesIndex * 2 + 1]
                    }
                  ]
                };
              },
              barBorderRadius: [0, 30, 30, 0]
            }
          },
          data: p
        });
      });
      this.charts = echarts.init(this.$refs.myChart); // 获取echart对象
      let option = {
        color: options.color,
        tooltip: {
          trigger: "axis",
          axisPointer: {
            type: "shadow"
          }
        },
        toolbox: {},
        grid: {
          top: 10,
          left: 16,
          right: 30,
          bottom: 10,
          containLabel: true
        },
        yAxis: [
          {
            type: "category",
            axisTick: {
              show: false,
              color: "#707070"
            },
            axisLabel: {
              textStyle: {
                fontSize: 14,
                color: "#323232"
              }
            },
            axisLine: {
              lineStyle: {
                color: "#707070"
              }
            },
            data: yAxisData
          }
        ],
        xAxis: {
          type: "value",
          nameTextStyle: {
            fontSize: 14,
            color: "#4D4D4D"
          },
          axisLabel: {
            textStyle: {
              fontSize: 12,
              color: "#323232"
            },
            interval: 0
          },
          axisLine: {
            lineStyle: {
              color: "#707070"
            }
          },
          splitLine: {
            show: false
          }
        },
        series: serObj
      };

      // 是否增加滚动条
      if (yAxisData.length > 11) {
        option.dataZoom = [
          {
            type: "slider",
            show: true,
            start: 74,
            end: 100,
            handleSize: 8,
            yAxisIndex:0,
          },
          {
            type: "inside",
            start: 74,
            end: 100,
            yAxisIndex:0
          }
        ];
      } else {
        option.grid.bottom = "20";
        option.dataZoom = [];
      }

       // 工具条
      if (options.toolbox) {
        option.toolbox = options.toolbox;
      }

      // 判断是否有lengend
      if (options.legend) {
        option.legend = {
          data: legend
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
    resize() {
      setTimeout(this.charts.resize, 1000);
    }
  },
  // 调用
  mounted() {
    
  }
};
</script>
<style>

</style>
