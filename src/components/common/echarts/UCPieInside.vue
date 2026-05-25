<!--
 * @Descripttion: 普通饼图
 * @version: 
 * @Author: zkc
 * @Date: 
 * @LastEditors: zkc
 * @LastEditTime: 2021-10-18 15:11:54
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
  name: "UCPieInside",
  data() {
    return {
      charts: "",
      total: 0,
      options:{
        name:'',
        legend: false,  //是否显示图例
          toolbox: {},
          data: [
            { value: 0, name: "林草覆盖" },
            { value: 0, name: "荒漠与裸露地" },
            { value: 0, name: "种植土地" },
            { value: 0, name: "房屋建筑" }
          ],
          color: [
            "#14FF00",
            "#4E7AFF",
            "#00FE91",
            "rgba(32,48,86,0.3)",
            "#36AAFF",
            "#4E7AFF",
            "#00FE91",
            "#0EE9D9",
            "#3B3FFE ",
            "#FBCD13"
          ]
        }
    };
  },
 
  methods: {
    initChart(options) {
      if (!options) {
        options = this.options;
      }
      if(!options.name){
        options.name = "总个数(个)"
      }
      let pieData = [];
      let legData = []; // 图列
      this.total = _.sumBy(options.data, o => {
        return o.value;
      });
      if(!this.total){
        this.total = 0;
      }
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
        title: {
          text: options.name || '',
          subtext: this.total+'',
          x: "center",
          y: "center",
          itemGap: 5,
          textStyle: {
            fontWeight: "normal",
            color: "#000",
            fontSize: 16
          },
          subtextStyle: {
            color: "#fff",
            fontSize: 24,
            fontWeight: "normal"
          }
        },
        tooltip: {
          show: false
        },
         grid: {
          left: "20",
          right: "20",
          top: "20",
          containLabel: true
        },
        legend: {
          show: false,
         
        },
      
        series: [
          {
            name: '',
            type: "pie",
            clockWise: false,
            radius: ["60%", "75%"],
            center: ["50%", "50%"],
            hoverAnimation: false,
          startAngle:90,
            itemStyle: {
              normal: {
                label: {
                  show: false,
                }
              }
            },
            data: pieData
          }
        ]
      };

         // 工具条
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
