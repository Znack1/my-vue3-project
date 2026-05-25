<!--
 * @Descripttion:  echart line组件
 * @version: 1.0
 * @Author: zkc
 * @Date: 2021-10-11 14:41:12
 * @LastEditors: zkc
 * @LastEditTime: 2023-01-15 00:36:02
 * @input: 
   数据类型obj : pieObj = {
         data: [
            { value: 33325, name: "2015年",type:'1' },
          { value: 14110, name: "2016年",type:'1'  },
          { value: 43632, name: "2017年",type:'1'  },
          { value: 23467, name: "2018年",type:'1'  },
          { value: 15789, name: "2019年",type:'1'  }
          ],
          color:['#eb2100', '#eb3600', '#d0570e',......];
            legend: false,  //是否显示图例
          toolbox: {},
          name: ""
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
  name: "UCBarX",
  data() {
    return {
      charts: "",
      options: {
        data:[
            { value: 3353, name: "兰州市", type: "2015-2016变化量" },
            { value: 3210, name: "嘉峪关市", type: "2015-2016变化量" },
            { value: 2234, name: "金昌市", type: "2015-2016变化量" },
            { value: 1135, name: "白银市", type: "2015-2016变化量" },
            { value: -1548, name: "天水市", type: "2015-2016变化量" },
            { value: 3355, name: "武威市", type: "2015-2016变化量" },
            { value: 6310, name: "张掖市", type: "2015-2016变化量" },
            { value: -3234, name: "平凉市", type: "2015-2016变化量" },
            { value: -2135, name: "酒泉市", type: "2015-2016变化量" },
            { value: 1548, name: "庆阳市", type: "2015-2016变化量" }
          ],
          color: [
            "#397BE6 ",
            "#6BB2F4",
            "#8bd46e",
            "#09bcb7",
            "#6EDB8F",
            "#FBCD13",
            "#E6965C ",
            "#748BE6 ",
            "#8643E0 ",
            "#A877ED"
          ],
           legend: true,  //是否显示图例
          toolbox: {},
          name: ""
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
      let xAxisData = []; // x轴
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
        xAxisData.push(k);
        // 缺失数据情况补0
        _.each(legend, (leg, index) => {
          if (!data[leg]) {
            data[leg] = [];
          }
          let keyValue = _.find(o, { type: leg });
          if (keyValue) {
            data[leg].push(keyValue.value);
          } else {
            data[leg].push(0);
          }
        });
      });
      // 获取ser对象
      let idx = 0;
      _.each(data, (p, q) => {
        // 为了翻转正负数
        let data = [];

        _.each(p, (value, valueIndex) => {
          data.push({
            value: value,
            itemStyle: {
              normal: {
                color: new echarts.graphic.LinearGradient(0, 0, 0, 1, [
                  {
                    offset: 0,
                    color:
                      value > 0
                        ? options.color[idx * 2]
                        : options.color[idx * 2 + 1]
                  },
                  {
                    offset: 1,
                    color:
                      value > 0
                        ? options.color[idx * 2 + 1]
                        : options.color[idx * 2]
                  }
                ]),
                // barBorderRadius: value > 0 ? [30, 30, 0, 0] : [0, 0, 30, 30]
              }
            }
          });
        });

        serObj.push({
          name: q,
          type: "bar",
          smooth: true,
          symbol: "circle", //标记的图形为实心圆
          symbolSize: 10, //标记的大小
          barMaxWidth: 30,
          label: {
            normal: {
              show: true,
              color: "#323232",
              position: "top"
            }
          },
          itemStyle: {
            normal: {
              color: new echarts.graphic.LinearGradient(0, 0, 0, 1, [
                {
                  offset: 0,
                  color: options.color[idx * 2]
                },
                {
                  offset: 1,
                  color: options.color[idx * 2 + 1]
                }
              ])
            }
          },
          data: data
        });
        idx++;
      });
      
      
      this.charts = echarts.init(this.$refs.myChart); // 获取echart对象
      let option = {
        tooltip: {
          trigger: "axis",
          axisPointer: {
            // 坐标轴指示器，坐标轴触发有效
            type: "shadow" // 默认为直线，可选为：'line' | 'shadow'
          }
        },
        legend: {
          show: false
        },
        toolbox: {},
        grid: {
          left: "20",
          right: "20",
          top: "20",
          containLabel: true
        },
        xAxis: [
          {
            type: "category",
            data: xAxisData,
            axisTick: {
              alignWithLabel: true
            },
            boundaryGap: true,

            axisLabel: {
              // rotate:'20',
              color: "#323232",
              interval: 0
            }
          }
        ],
        yAxis: [
          {
            type: "value",
            axisLabel: {
              color: "#323232"
            }
          }
        ],
        series: serObj
      };

      // 工具条
      if (options.toolbox) {
        option.toolbox = options.toolbox;
      }
      // 是否增加滚动条
      if (xAxisData.length > 11) {
        option.dataZoom = [
          {
            type: "slider",
            show: true,
            start: 74,
            end: 100,
            handleSize: 8
          },
          {
            type: "inside",
            start: 74,
            end: 100
          }
        ];
      } else {
        option.grid.bottom = "20";
        option.dataZoom = [];
      }

      if (xAxisData.length > 8) {
        // option.xAxis[0].axisLabel.rotate = "20";
      }

      // 判断是否有lengend
      if (options.legend) {
        if(xAxisData.length < 11){
           option.xAxis[0].axisLabel.rotate = "0";
        }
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
    // risize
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