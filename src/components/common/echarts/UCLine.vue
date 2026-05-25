<!--
 * @Descripttion:  echart line组件
 * @version: 1.0
 * @Author: zkc
 * @Date: 2021-10-11 14:41:12
 * @LastEditors: zkc
 * @LastEditTime: 2022-12-31 22:44:21
 * @input: 
   数据类型obj : pieObj = {
        legend: false,  //是否显示图例
        toolbox: {},
        name: "",
         data: [
            { value: 33325, name: "2015年",type:'1' },
          { value: 14110, name: "2016年",type:'1'  },
          { value: 43632, name: "2017年",type:'1'  },
          { value: 23467, name: "2018年",type:'1'  },
          { value: 15789, name: "2019年",type:'1'  }
          ],
          color:['#eb2100', '#eb3600', '#d0570e',......];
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
  name: "UCLine",
  data () {
    return {
      charts: "",
      options: {
        legend: true,  //是否显示图例
        toolbox: {},
        name: "",
        data: [
          { value: 3325, name: "2015年",type:'混合实际比例' },
          { value: 1110, name: "2016年", type:'混合实际比例'  },
          { value: 462, name: "2017年", type:'混合实际比例'  },
          { value: 2467, name: "2018年", type:'混合实际比例'  },
          { value: 1789, name: "2019年", type:'混合实际比例'  },
          { value: 3335, name: "2015年", type: '比例设定值' },
          { value: 141, name: "2016年", type: '比例设定值' },
          { value: 4362, name: "2017年", type: '比例设定值' },
          { value: 234, name: "2018年", type: '比例设定值' },
          { value: 1579, name: "2019年", type: '比例设定值' }
        ],
        color: [
          "rgba(54,170,255,0.4)",
          "rgba(54,170,255,0.1)",
          "rgba(54,170,255,1)",
          'rgba(69, 230, 104, 0.4)', 'rgba(69, 230, 104, 0.2)', 'rgba(69, 230, 104, 1)', 'rgba(255, 49, 45, 0.4)', 'rgba(255, 49, 45, 0.2)', 'rgba(255, 49, 45, 1)', 'rgba(66, 138, 242, 0.4)', 'rgba(66, 138, 242, 0.2)', 'rgba(66, 138, 242, 1)'
        ],

      }
    };
  },


  methods: {
    initChart (options) {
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

      // 生成ser对象
      let idx = 0;
      _.each(data, (p, q) => {
        serObj.push({
          name: q,
          type: "line",
          smooth: true,
          symbol: "circle", //标记的图形为实心圆
          symbolSize: 10, //标记的大小
          lineStyle: {
            normal: {
              width: 2
            }
          },
          areaStyle: {
            normal: {
              color: new echarts.graphic.LinearGradient(
                0,
                0,
                0,
                1,
                [
                  {
                    offset: 0,
                    color: options.color[3 * idx]
                  },
                  {
                    offset: 0.8,
                    color: options.color[3 * idx + 1]
                  }
                ],
                false
              )
            }
          },
          itemStyle: {
            normal: {
              color: options.color[3 * idx + 2]
            }
          },
          data: p
        });
        idx++;
      });

      this.charts = echarts.init(this.$refs.myChart); // 获取echart对象
      let option = {
        tooltip: {
          trigger: "axis",
          axisPointer: {
            lineStyle: {
              color: "#57617B"
            }
          }
        },
        toolbox: {},
        grid: {
          top: 10,
          left: 30,
          right: 30,
          containLabel: true
        },
        xAxis: [
          {
            type: "category",
            axisLine: {
              lineStyle: {
                color: "#57617B"
              }
            },
            axisLabel: {
              textStyle: {
                fontSize: 14,
                color: "#323232"
              },
              interval: 0
            },
            splitLine: {
              lineStyle: {
                color: "#57617B",
                type: "dashed"
              }
            },
            data: xAxisData
          }
        ],
        yAxis: [
          {
            type: "value",
            axisTick: {
              show: false
            },
            axisLine: {
              lineStyle: {
                color: "#fff"
              }
            },
            axisLabel: {
              margin: 10,
              textStyle: {
                fontSize: 14,
                color: "#323232"
              }
            },
            splitLine: {
              show: false
            }
          }
        ],
        series: serObj
      };

      if (options.toolbox) {
        option.toolbox = options.toolbox;
      }

      if (xAxisData.length > 11) {
        option.dataZoom = [
          {
            type: "slider",
            show: true,
            start: 95,
            end: 100,
            handleSize: 8
          },
          {
            type: "inside",
            start: 95,
            end: 100
          }
        ];
      } else {
        option.grid.bottom = "20";
        option.dataZoom = [];
      }

      if (xAxisData.length > 8) {
        option.xAxis[0].axisLabel.rotate = "15";
      }

      // 判断是否有lengend
      if (options.legend) {
        if (xAxisData.length < 11) {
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
    resize () {
      setTimeout(this.charts.resize, 1000);
    }
  },
  // 调用
  mounted () {
    this.initChart(this.options)
  }
};
</script>
<style>
.el-row {
  margin-bottom: 10px;
}
.panel-title {
  line-height: 24px;
  font-size: 16px;
  padding-left: 16px;
  position: relative;
  color: #323232;
}
.panel-title::before {
  content: "";
  width: 4px;
  height: 16px;
  position: absolute;
  left: 4px;
  top: 2px;
  background: #3072f6;
}
.pub_btn {
  padding: 4px 8px;
  line-height: 16px;
  border-radius: 10px;
  font-size: 12px;
  color: rgb(192, 192, 192);
  text-align: center;
  margin: 0 5px;
  background: rgba(255, 255, 255, 0.3);
}

.btn_active {
  background: #3072f6;
  color: #323232;
}
</style>
