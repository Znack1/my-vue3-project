<!--
 * @Descripttion:  echart line组件
 * @version: 1.0
 * @Author: zkc
 * @Date: 2021-10-11 14:41:12
 * @LastEditors: zkc
 * @LastEditTime: 2021-10-18 15:10:54
 * @input: 
   数据类型obj :  options:{
          data: [
          { value: 33325, name: '2015年',type:'1',chartType:'bar' },
          { value: 14110, name: '2016年',type:'1' ,chartType:'bar' },
          { value: 43632, name: '2017年',type:'1' ,chartType:'bar' },
          { value: 23467, name: '2018年',type:'1' ,chartType:'bar' },
          { value: 15789, name: '2019年',type:'1',chartType:'bar'  },
           { value: 33325, name: '2015年',type:'2',chartType:'line' },
          { value: 14110, name: '2016年',type:'2' ,chartType:'line' },
          { value: 43632, name: '2017年',type:'2' ,chartType:'line' },
          { value: 23467, name: '2018年',type:'2' ,chartType:'line' },
          { value: 15789, name: '2019年',type:'2',chartType:'line'  }
          ],
          color: [
            '#397BE6',
            '#6BB2F4',
            'rgba(54,170,255,0.6)',
            'rgba(54,170,255,0.2)',
            'rgba(54,170,255,1)'
          ],
          legend: false,  //是否显示图例
          toolbox: {},
          name: ''
        }
 * @out: no param
-->

<template>
  <div ref='myChart' style='width: 100%;height: 100%'></div>
</template>
<script>
import echarts from 'echarts';
import _ from 'lodash';
export default {
  name: 'UCBarLine',
  data () {
    return {
      charts: '',
      options: {
        data: [{ value: 33325, name: '2015年', type: '1', chartType: 'bar' },
        { value: 14110, name: '2016年', type: '1', chartType: 'bar' },
        { value: 43632, name: '2017年', type: '1', chartType: 'bar' },
        { value: 23467, name: '2018年', type: '1', chartType: 'bar' },
        { value: 15789, name: '2019年', type: '1', chartType: 'bar' },
        { value: 33325, name: '2015年', type: '2', chartType: 'line' },
        { value: 1411, name: '2016年', type: '2', chartType: 'line' },
        { value: 4362, name: '2017年', type: '2', chartType: 'line' },
        { value: 2347, name: '2018年', type: '2', chartType: 'line' },
        { value: 15789, name: '2019年', type: '2', chartType: 'line' }],
        color: {
          'barColor': [
            '#397BE6',
            '#6BB2F4',
          ],
          'lineColor': [
            'rgba(54,170,255,0.6)',
            'rgba(54,170,255,0.2)',
            'rgba(54,170,255,1)'
          ]
        },
        legend: false,  //是否显示图例
        toolbox: {},
        name: ''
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
      let groupByType = _.groupBy(options.data, 'type');
      _.each(groupByType, (item, key) => {
        legend.push(key);
      });

      let groupByName = _.groupBy(options.data, 'name');
      // 获取数据
      _.each(groupByName, (o, k) => {
        xAxisData.push(k);
      });


      let groupByChartType = _.groupBy(options.data, 'chartType');
      _.each(groupByChartType, (o, k) => {
        let groupByTypeChartType = _.groupBy(o, 'type');
        _.each(groupByTypeChartType, (v, m) => {
          if (!data[m + k]) {
            data[m + k] = {
              data: [],
              type: k,
            };
          }
          _.each(xAxisData, (xAxiName) => {
            let keyValue = _.find(v, { name: xAxiName });
            if (keyValue) {
              data[m + k].data.push(keyValue.value);
            } else {
              data[m + k].data.push(0);
            }
          })
        })


      })

      // 获取ser对象
      let idxBar = 0, idxLine = 0;
      _.each(data, (p, q) => {
        // 为了翻转正负数

        if (p.type == 'bar') {
          let seriesData = [];

          _.each(p.data, (value, key) => {
            seriesData.push({
              value: value,
              itemStyle: {
                normal: {
                  color: new echarts.graphic.LinearGradient(0, 0, 0, 1, [
                    {
                      offset: 0,
                      color:
                        value > 0
                          ? options.color.barColor[idxBar * 2]
                          : options.color.barColor[idxBar * 2 + 1]
                    },
                    {
                      offset: 1,
                      color:
                        value > 0
                          ? options.color.barColor[idxBar * 2 + 1]
                          : options.color.barColor[idxBar * 2]
                    }
                  ]),
                  barBorderRadius: value > 0 ? [30, 30, 0, 0] : [0, 0, 30, 30]
                }
              }
            });
          });

          // 新建柱子 serObj
          serObj.push({
            name: q,
            type: 'bar',
            smooth: true,
            symbol: 'circle', //标记的图形为实心圆
            symbolSize: 10, //标记的大小
            barMaxWidth: 30,
            label: {
              normal: {
                show: true,
                color: '#323232',
                position: 'top'
              }
            },

            data: seriesData
          });
          idxBar++
        } else if (p.type == 'line') {
          // 新建折线 serObj
          serObj.push({
            name: q,
            type: 'line',
            smooth: true,
            symbol: 'circle', //标记的图形为实心圆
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
                      color: options.color.lineColor[3 * idxLine]
                    },
                    {
                      offset: 0.8,
                      color: options.color.lineColor[3 * idxLine + 1]
                    }
                  ],
                  false
                )
              }
            },
            itemStyle: {
              normal: {
                color: options.color.lineColor[3 * idxLine + 2]
              }
            },
            data: p.data
          });
          idxLine++
        }

      });
      this.charts = echarts.init(this.$refs.myChart); // 获取echart对象
      let option = {
        tooltip: {
          trigger: 'axis',
          axisPointer: {
            // 坐标轴指示器，坐标轴触发有效
            type: 'shadow' // 默认为直线，可选为：'line' | 'shadow'
          }
        },
        legend: {
          show: false
        },
        toolbox: {},
        grid: {
          left: '20',
          right: '20',
          top: '20',
          containLabel: true
        },
        xAxis: [
          {
            type: 'category',
            data: xAxisData,
            axisTick: {
              alignWithLabel: true
            },
            boundaryGap: true,

            axisLabel: {
              // rotate:'20',
              color: '#323232',
              interval: 0
            }
          }
        ],
        yAxis: [
          {
            type: 'value',
            axisLabel: {
              color: '#323232'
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
            type: 'slider',
            show: true,
            start: 74,
            end: 100,
            handleSize: 8
          },
          {
            type: 'inside',
            start: 74,
            end: 100
          }
        ];
      } else {
        option.grid.bottom = '20';
        option.dataZoom = [];
      }

      if (xAxisData.length > 8) {
        option.xAxis[0].axisLabel.rotate = '20';
      }

      // 判断是否有lengend
      if (options.legend) {
        if (xAxisData.length < 11) {
          option.xAxis[0].axisLabel.rotate = '0';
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
        'resize',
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
    
  }
};
</script>
<style>
</style>