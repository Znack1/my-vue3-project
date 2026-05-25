
<template>
    <div class="div_table">
        <el-table ref="ucTalbe" border stripe height="calc(100% - 40px)" @select="_selectionChange"
            @select-all="_selectionChange" :data="tablePageItems" style="width: 100%;" show-overflow-tooltip>
            <el-table-column type="selection" width="45">

            </el-table-column>
            <el-table-column align="center" min-width="120" v-for="(headerItem, index) in headerItems" :key="index" :prop="headerItem.name"
                :label="headerItem.aliasName" show-overflow-tooltip></el-table-column>
            <el-table-column align="center" v-if="isEdit" label="操作" width="160" fixed="right">
                <template slot-scope="scope">
                    <span style="color:#409EFF;cursor:pointer;margin: 0 3px;"
                        @click.stop="_editRow(scope.row)">修改</span>
                    <span style="color:#409EFF;cursor:pointer;margin: 0 3px;" @click.stop="_delRow(scope.row)">删除</span>
                </template>
            </el-table-column>
        </el-table>
        <div style="height:40px;">
            <el-footer class="pageFooter" v-show="ucSetting.pagination.total > 0"
                style="height:32px;margin-top:6px;float:left;">
                <el-pagination background @current-change="_paginationCurrentChange"
                    :page-size="ucSetting.pagination.paginationCount" :hide-on-single-page="false"
                    :current-page.sync="ucSetting.pagination.curPageIndex"
                    :pager-count="ucSetting.pagination.pagerCount" layout="total,prev, pager, next"
                    :total="ucSetting.pagination.total"></el-pagination>
            </el-footer>
        </div>
    </div>
</template>

<script>
import _ from "lodash";
import $ from "jquery";
import { EventManageCode } from '../../model/eventManageCode/EventManage';
export default {
    name: "sheetTable",
    data () {
        return {
            curCheckRows: new Array(),
            tablePageItems: new Array(),
            curTableItems: new Array(),
            ucSetting: {
                loading: false,
                pagination: {
                    //每页的个数
                    paginationCount: 10,
                    //当前索引
                    curPageIndex: 1,
                    //显示页数
                    pagerCount: 5,
                    //总数
                    total: 0
                }
            },
        };
    },
    props: {
        isEdit: {
            type: Boolean,
            default () {
                return false
            },
        },
        tableItems: {
            type: Array,
            default () {
                return [{ name: "测试" }];
            },
            deep: true
        },
        headerItems: {
            type: Array,
            default () {
                return new Array();
            }
        },
    },
    mounted () {
        this.curTableItems = _.cloneDeep(this.tableItems)
        this._paginationCurrentChange(1);
    },
    watch: {
        tableItems: {
            handler (newItems, oldItems) {

                let self = this;
                this.curTableItems = _.cloneDeep(newItems)
                self._paginationCurrentChange(1);
            },
            deep: true
        }
    },

    methods: {
        init () { },


        // 表格选择变化
        _selectionChange (selection, row) {

            this.curCheckRows = selection;

        },

        // checkbox点击
        _checkClcik () {
            this._validatHeadCheckbox();
        },



        /**
         * 当前页索引改变
         */
        _paginationCurrentChange (pageIndex) {
           
            let self = this;
            self.curCheckRows = [];
            if (pageIndex <= 0 || !this.ucSetting.pagination) return;
            this.ucSetting.pagination.curPageIndex = pageIndex;
            self.ucSetting.pagination.total = this.curTableItems.length;
            this.tablePageItems = this.curTableItems.slice(
                (this.ucSetting.pagination.curPageIndex - 1) *
                this.ucSetting.pagination.paginationCount,
                this.ucSetting.pagination.curPageIndex *
                this.ucSetting.pagination.paginationCount,
            );

        },

        // 编辑
        _editRow(row){
            this.$emit(EventManageCode.editMetaRow,row)
        },
      
        _delRow (row) {
            let self = this;
            this.$confirm('此操作将永久删除该记录, 是否继续?', '提示', {
                confirmButtonText: '确定',
                cancelButtonText: '取消',
                type: 'warning'
            }).then(() => {
                this.$emit(EventManageCode.delMeteRows,[row])
            }).catch(() => {
                this.$message({
                    type: 'info',
                    message: '已取消删除'
                });
            });
        },

        _delRows () {
            if (this.curCheckRows.length > 0){
                this.$confirm('此操作将永久删除该记录, 是否继续?', '提示', {
                    confirmButtonText: '确定',
                    cancelButtonText: '取消',
                    type: 'warning'
                }).then(() => {
                    this.$emit(EventManageCode.delMeteRows, this.curCheckRows)
                }).catch(() => {
                    this.$message({
                        type: 'info',
                        message: '已取消删除'
                    });
                });
            }else{
                this.$message.warning("请选择数据！")
            }
          
        },

        /**
       * @name: zkc
       * @msg: 选择事件
       * @return {*}
       */
        _selectionHandle (selection) {
            this.curCheckRows = selection;
        },
      

       
    }
};
</script>

<style lang="less" scoped>
.div_table {
    width: calc(100% - 20px);
    margin: 0 auto;

    // height: 100%;
    :deep(.el-table td) ,
    :deep(.el-table th)
   {
        padding: 8px 0;
        font-size: 14px;
    }

     :deep(.el-checkbox__label)  {
        font-size: 14px;
    }
}
</style>