<!--
 * @Descripttion: 
 * @version: 1.0
 * @Author: zkc
 * @Date: 2021-10-15 09:48:16
 * @LastEditors: zkc
 * @LastEditTime: 2021-10-18 15:12:26
 * @input: no param
 * @out: no param
-->
<template>
  <div ref="myChart"  style="width: 100%;height: 100%"></div>
</template>
<script>
import echarts from "echarts";
import _ from "lodash";
export default {
  name: "UCLineGrid",
  data() {
    return {
      charts: "",
      options:{
          data: [
            { value: 33325, name: "2015年" },
            { value: 14110, name: "2016年" },
            { value: 43632, name: "2017年" },
            { value: 23467, name: "2018年" },
            { value: 15789, name: "2019年" }
          ],
          color: [
            "rgba(54,170,255,0.4)",
            "rgba(54,170,255,0.1)",
            "rgba(54,170,255,1)"
          ],
           legend: false,  //是否显示图例
           toolbox: {},
           name: ''
        }
    };
  },
 
  methods: {
    initChart(options) {
      let  idx = 0;
      if (!options) {
        options = this.options;
      } else {
        options.color = options.color.concat(this.options.color);
      }

      let data = [];
      let xAxisData = []; // x轴
      
      // 获取数据
      _.each(options.data, o => {
        xAxisData.push(o.name);
        data.push(o.value);
      });

      this.charts = echarts.init(this.$refs.myChart); // 获取echart对象
      let option = {
        backgroundColor: "rgba(0,0,0,0)",
        title: {},
        tooltip: {
          trigger: "axis"
        },
        grid: {
          left: "30",
          right: "30",
          top: "20",
          bottom: "10",
          containLabel: true
        },
        xAxis: [
          {
            type: "category",
            boundaryGap: false,
            data: xAxisData,
            axisLabel: {
              show: true,
              textStyle: {
                color: "#ffffff", //X轴文字颜色
                fontSize: 16
              }
            },
            axisLine: {
              lineStyle: {
                color: ["#1f63a3"],
                width: 1
              }
            },
            splitLine: {
              show: true,
              lineStyle: {
                color: ["#1f63a3"],
                width: 1
              }
            }
          }
        ],
        yAxis: [
          {
            type: "value",
            splitNumber: 3,
            axisLabel: {
              formatter: "{value} ",
              color: "#8a9cef",
              textStyle: {
                fontSize: 16
              }
            },
            axisLine: {
              show: true,
              lineStyle: {
                color: "#1f63a3"
              }
            },
            splitLine: {
              show: true,
              lineStyle: {
                color: ["#1f63a3"],
                width: 1
              }
            }
          }
        ],
        series: [
          {
            name: options.name,
            smooth: true,
            type: "line",
            data: data,
            lineStyle: {
              color: "#e5901d",
              width: 3
            },
            areaStyle: {
              color: new echarts.graphic.LinearGradient(0, 0, 0, 1, [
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
          }
        ]
      };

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
