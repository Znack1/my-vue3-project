<!--
 * @Descripttion: 
 * @version: 
 * @Author: zkc
 * @Date: 2026-05-12 01:27:51
 * @LastEditors: zkc
 * @LastEditTime: 2026-05-13 00:50:21
-->
<!--
 * @Author: wutt
 * @Date: 2021-05-12 17:43:41
 * @LastEditors: zkc
 * @LastEditTime: 2026-05-12 23:16:56
 * @Description: 
 * @FilePath: /DistributionPortalHtml/src/components/login/Login.vue
-->
<template>
  <div class="login">
    <!-- PC 端 -->
    <div class="logincontent">
      <div class="leftbox">
        <img src="../assets/images/logo.png" />
        <div class="titlebox">
          <div class="title">上海伟诺智慧物联交互平台</div>
          <div class="subtile">
            Shanghai Weinuo Smart Internet of Things Interactive Platform
          </div>
        </div>
      </div>

      <div class="rightbox">
        <div class="subTitleDiv">
          <span class="subTitle">Welcome欢迎登录</span>
        </div>

        <el-form
          ref="loginForm"
          :model="user"
          :rules="loginRules"
          class="login-form"
        >
          <el-form-item prop="username">
            <el-input
              v-model="user.username"
              prefix-icon="User"
              placeholder="请输入用户名"
            />
          </el-form-item>

          <el-form-item prop="password">
            <el-input
              v-model="user.password"
              prefix-icon="Lock"
              type="password"
              placeholder="请输入密码"
            />
          </el-form-item>

          <el-form-item prop="yzm">
            <el-input
              v-model="user.yzm"
              prefix-icon="CircleCheck"
              placeholder="请输入验证码"
            >
              <template #append>
                <SIdentify
                  canvasid="cavansid"
                  :identifyCode="yzm"
                  :contentHeight="32"
                  @changeCode="changeCode"
                />
                
              </template>
            </el-input>
          </el-form-item>

          <el-checkbox v-model="user.rememberMe">
            记住密码
          </el-checkbox>

          <el-form-item>
            <el-button
              :loading="loading"
              type="primary"
              style="width: 100%; font-size: 20px"
              @click="login('loginForm')"
            >
              <span v-if="!loading">立 即 登 录</span>
              <span v-else>登 录 中...</span>
            </el-button>
          </el-form-item>
        </el-form>
      </div>
    </div>

    <!-- 移动端 -->
    <div class="logincontent_moblie">
      <img src="../assets/images/logo1.png" class="mobile_logo" />

      <div class="rightbox">
        <el-form
          ref="loginForm1"
          :model="user"
          :rules="loginRules"
          class="login-form"
        >
          <!-- 表单项与 PC 端一致 -->
          <el-form-item prop="username">
            <el-input v-model="user.username" placeholder="请输入用户名" />
          </el-form-item>

          <el-form-item prop="password">
            <el-input
              v-model="user.password"
              type="password"
              placeholder="请输入密码"
            />
          </el-form-item>

          <el-form-item prop="yzm">
            <el-input v-model="user.yzm" placeholder="请输入验证码">
              <template #append>
                <SIdentify
                  canvasid="mobliecavans"
                  v-model="yzm"
                  :contentHeight="32"
                  @changeCode="changeCode"
                />
              </template>
            </el-input>
          </el-form-item>

          <el-checkbox v-model="user.rememberMe">
            记住密码
          </el-checkbox>

          <el-form-item>
            <el-button
              :loading="loading"
              type="primary"
              style="width: 100%"
              @click="login('loginForm1')"
            >
              立即登录
            </el-button>
          </el-form-item>
        </el-form>
      </div>
    </div>

    <div class="el-login-footer">
      <span>灵犀智联提供网络技术支持</span>
    </div>
  </div>
</template>

<script setup>
import { ref, reactive, onMounted } from 'vue'
import { useRouter } from 'vue-router'
import { ElMessage } from 'element-plus'

import  CustomUser from '../model/CustomUser'
import { UserService } from '../services/UserService.js'
import { ServiceUrlConfig } from '../config/ServiceUrlConfigJs'
import SIdentify from '../components/common/SIdentify.vue'
import Cookies from 'js-cookie'
import { STORAGE_KEYS } from '@/constants/storageKeys'
/* -----------------------------
 * 响应式数据
 * ----------------------------- */
const loginForm = ref(null)
const loginForm1 = ref(null)

const yzm = ref('')
const loading = ref(false)

const user = reactive(new CustomUser())

const router = useRouter()

/* -----------------------------
 * 表单校验规则
 * ----------------------------- */
const loginRules = {
  username: [{ required: true, message: '用户名不能为空', trigger: 'blur' }],
  password: [{ required: true, message: '密码不能为空', trigger: 'blur' }],
  yzm: [
    { required: true, message: '请输入验证码', trigger: 'blur' },
    {
      validator: (rule, value, callback) => {
        if (yzm.value !== value) {
          user.yzm = ''
          changeCode()
          callback(new Error('请输入正确的验证码'))
        } else {
          callback()
        }
      },
      trigger: 'blur'
    }
  ]
}

/* -----------------------------
 * 生命周期
 * ----------------------------- */
onMounted(() => {
  getCookie()
  changeCode()
})

/* -----------------------------
 * 方法
 * ----------------------------- */
function getCookie() {
  user.username =
    Cookies.get(STORAGE_KEYS.USERNAME) || ''
  user.password =
    Cookies.get(STORAGE_KEYS.PASSWORD) || ''
  user.rememberMe =
    Cookies.get(STORAGE_KEYS.REMEMBER_ME) === 'true'
}

async function login(formRef) {
  loading.value = true
  try {
    await loginForm.value?.validate()

    // const customUser = await UserService.login(
    //   user.username,
    //   user.password
    // )

    Cookies.set(
      STORAGE_KEYS.REMEMBER_ME,
      user.rememberMe,
      { expires: 7 }
    )

    if (user.rememberMe) {
      Cookies.set(
       STORAGE_KEYS.USERNAME,
        user.username,
        { expires: 7 }
      )
      Cookies.set(
      STORAGE_KEYS.PASSWORD,
        user.password,
        { expires: 7 }
      )
    } else {
      Cookies.remove(STORAGE_KEYS.USERNAME)
      Cookies.remove(STORAGE_KEYS.PASSWORD)
    }

    ElMessage.success('登录成功')
    router.push('/home')
  } catch (error) {
    ElMessage.warning(error.message || '用户名或密码错误')
    changeCode()
  } finally {
    loading.value = false
  }
}

function createCode() {
  // const chars = '0123456789abcdefghijklmnopqrstuvwxyz'
  // yzm.value = Array.from({ length: 4 }, () =>
  //   chars[Math.floor(Math.random() * chars.length)]
  // ).join('')
  yzm.value = Math.random()
    .toString(36)
    .substring(2,6)
    .toUpperCase()
}

function changeCode() {
  createCode()
}
</script>

<style lang="less" scoped>
.login {
  display: flex;
  justify-content: center;
  align-items: center;
  height: 100%;
  background-image: url("../assets/images/login-background.png");
  background-size: cover;

  .logincontent {
    .leftbox {
      width: 500px;
      background: white;
      height: 500px;
      float: left;
      border-radius: 12px 0px 0px 12px;

      img {
        width: 50%;
        margin: 0 auto;
        display: block;
        margin-top: 70px;
      }

      .titlebox {
        width: 100%;
        margin: 0 auto;
        margin-top: 20px;
        text-align: center;

        .title {
          font-size: 32px;
          font-family: Microsoft YaHei, Microsoft YaHei-Regular;
          font-weight: 800;
          color: #111111;
          width: 100%;
          line-height: 50px;
        }

        .subtile {
          font-size: 14px;
          font-family: Arial, Arial-Regular;
          font-weight: 400;
          color: #111111;
          width: 100%;
          line-height: 20px;
        }
      }
    }

    .rightbox {
      width: 500px;
      height: 500px;
      float: left;
      opacity: 0.6;
      background: #000000;
      border-radius: 0px 12px 12px 0px;
      padding: 20px 15px;

      .subTitleDiv {
        color: white;
        text-align: left;
        font-size: 30px;
        text-align: left;
        height: 60px;
        line-height: 60px;
        border-bottom: 4px solid rgb(61, 153, 251);
      }

      .login-form {
        margin: 0 auto;
        margin-top: 50px;
        width: 80%;
        text-align: left;

        ::v-deep( .el-form-item ){
          margin-bottom: 30px;

        }

        .el-form-item:last-of-type {
          margin-bottom: 15px;
        }

        ::v-deep( .el-checkbox) {
          color: white
        }
      }

      // ::v-deep( .el-input__inner) {
      //   background: transparent;
      //   // color: white;
      //   border: none;
      //   border-bottom: 1px solid #fff;
      //   padding-left: 32px;
      //   font-size: 16px;
      // }

      ::v-deep( .el-input__prefix) {
        font-size: 26px;
        color: white;
        top: -3px;
      }
    }
  }

    ::v-deep( .el-input-group__append) {
      padding: 0
    }

  .el-login-footer {
    height: 40px;
    line-height: 40px;
    position: fixed;
    bottom: 0;
    width: 100%;
    text-align: center;
    color: #fff;
    font-family: Arial;
    font-size: 12px;
    letter-spacing: 1px;
  }
}

.logincontent_moblie {
  display: none;
}

@media (max-width:768px) {
  .logincontent {
    display: none;
  }
  .subTitleDiv{
    display: none;
  }
  .logincontent_moblie {
    display: block;
    margin-top:-50px;
    .mobile_logo{
      width:80%;height:auto;
      margin-bottom:40px;
    }
    .rightbox {
        width: 90%;
        margin:0 auto;
        opacity: 0.6;
        background: #000000;
        border-radius: 5px;
        padding: 15px 10px;
    
        .subTitleDiv {
          color: white;
          text-align: left;
          font-size: 30px;
          text-align: left;
          height: 60px;
          line-height: 60px;
          border-bottom: 4px solid rgb(61, 153, 251);
        }
    
        .login-form {
          margin: 0 auto;
          margin-top: 0px;
          width: 100%;
          text-align: left;
    
          ::v-deep( .el-form-item) {
            margin-bottom: 30px;
    
          }
    
          .el-form-item:last-of-type {
            margin-bottom: 15px;
          }
    
          ::v-deep(.el-checkbox) {
            color: white
          }
        }
    
        ::v-deep( .el-input__inner) {
          background: transparent;
          color: white;
          border: none;
          border-bottom: 1px solid #fff;
          padding-left: 40px;
          font-size: 16px;
        }
    
        ::v-deep( .el-input__prefix) {
          font-size: 26px;
          color: white;
          top: -3px;
        }
      
    }
  }
}
</style>

