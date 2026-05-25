<!--
 * @Descripttion: 设备管理
 * @version: 1.0
 * @Author: zkc
 * @Date: 2022-11-17 19:48:25
 * @LastEditors: zkc
 * @LastEditTime: 2023-01-01 21:04:13
 * @input: no param
 * @out: no param
-->
<template>
    <div class="div_users">
        <UCLeftMenu ref="leftMenu" class="menu"></UCLeftMenu>
        <div class="div_rightContent">
            <UCUserTable ref="ucUserTable"></UCUserTable>
        </div>

    </div>
</template>

<script>
import UCLeftMenu from '../components/common/UCLeftMenu.vue';
import { MenuItems } from '../model/MenuItem';
import UCUserTable from '../components/usermanager/UCUserTable.vue'
export default {
    name: "UCUsers",
    data () {
        return {

        }
    },
    components: {
        UCLeftMenu,
        UCUserTable
    },

    methods: {
        _getMenu () {
            let menuItems = MenuItems.mockUserMenu();
            this.$refs.leftMenu.init(menuItems.objects);
            this.menuClick(menuItems.objects[0])
        },


        //菜单点击
        menuClick (item) {
            this.curMenuItem = item.type;
        },

        // 事件监听
        _initEvent () {

        }

    },
    mounted () {
        this._getMenu();
    }
}
</script>

<style lang="less" scoped>
.div_users {
    background: rgb(200, 200, 200);
    width: 100%;
    height: 100%;

    .menu {
        float: left;
        width: 260px;
        height: 100%;
        background: #42475b;
    }

    .div_rightContent {
        width: calc(100% - 260px);
        height: 100%;
        float: right;
        display: flex;
        align-items: center;
        background: #e3e3e8;
        justify-content: center
    }
}
</style>