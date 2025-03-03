<template>
  <div class="popup orange-border" id="app">

    <div class="header green-border">

      <div class="logo pink-border">
        <img src="../../public/icons/icon48.png" alt="Quick Form" />
        <span>Quick-Form</span>
      </div>

      <div class="nav-bar">
        <div class="menu" ref="navMenuRef">
          <router-link class="link" to="/config">
            <el-icon>
              <document />
            </el-icon>
            Config
          </router-link>
          <router-link class="link" to="/about">
            <el-icon>
              <document />
            </el-icon>
            About
          </router-link>
          <a @click="subscribe">Login</a>
        </div>

        <div class="expand-menu" @click="expandMenuToggle">
          <svg v-if="expand" t="1739884575352" class="icon" viewBox="0 0 1024 1024" version="1.1"
            xmlns="http://www.w3.org/2000/svg" p-id="4192" width="32" height="32"
            xmlns:xlink="http://www.w3.org/1999/xlink">
            <path
              d="M954.88 237.056H69.12a43.52 43.52 0 1 1 0-87.04h885.248c24.064 0 43.52 19.456 43.52 43.52s-18.944 43.52-43.008 43.52zM954.88 555.52H69.12a43.52 43.52 0 1 1 0-87.04h885.248c24.064 0 43.52 19.456 43.52 43.52s-18.944 43.52-43.008 43.52zM954.88 874.496H69.12a43.52 43.52 0 1 1 0-87.04h885.248c24.064 0 43.52 19.456 43.52 43.52 0.512 24.064-18.944 43.52-43.008 43.52z"
              fill="#bfbfbf" p-id="4193"></path>
          </svg>
          <svg v-else t="1739970769440" class="icon" viewBox="0 0 1024 1024" version="1.1"
            xmlns="http://www.w3.org/2000/svg" p-id="2860" width="32" height="32">
            <path
              d="M512 451.669333l225.834667-225.834666a42.666667 42.666667 0 0 1 60.330666 60.330666l-512 512a42.666667 42.666667 0 1 1-60.330666-60.330666L451.669333 512 225.834667 286.165333a42.666667 42.666667 0 0 1 60.330666-60.330666L512 451.669333z m76.501333 197.162667a42.666667 42.666667 0 0 1 60.330667-60.330667l149.333333 149.333334a42.666667 42.666667 0 0 1-60.330666 60.330666l-149.333334-149.333333z"
              p-id="2861" fill="#bfbfbf"></path>
          </svg>
        </div>
      </div>
    </div>
    <div class="main yellow-border">
      <router-view></router-view>
    </div>

    <!-- <el-container>
      <el-aside width="200px">
        <el-menu default-active="2" class="el-menu-vertical-demo" :collapse="isCollapse" @open="handleOpen"
                 background-color="#224b5f" text-color="#ffffff" active-text-color="#ffd700" @close="handleClose">
          <el-menu-item index="1">
            <router-link to="/config">
              <el-icon>
                <icon-menu/>
              </el-icon>
            </router-link>
            <template #title>Config</template>
</el-menu-item>
<el-menu-item index="2">
  <router-link to="/about">
    <el-icon>
      <document />
    </el-icon>
  </router-link>
  <template #title>About</template>
</el-menu-item>
<el-menu-item @click="subscribe">
  <el-icon>
    <setting />
  </el-icon>
  <template #title>Login</template>
</el-menu-item>
</el-menu>
</el-aside>
<el-container>
  <el-header>
    <router-link to="/home" class="logo" style="display: flex; align-items: center; color: #ffffff">
      <img src="../../public/icons/icon32.png" alt="Quick Form" />
    </router-link>
  </el-header>
  <el-main style="border: 1px solid orchid;">
    <router-view></router-view>
  </el-main>
  <el-footer>Footer</el-footer>
</el-container>
</el-container> -->
  </div>
</template>

<script setup>
import { ref } from 'vue'

const navMenuRef = ref(null)
const expand = ref(true)

const expandMenuToggle = () => {
  if (navMenuRef.value.classList.contains('show')) {
    navMenuRef.value.classList.remove('show')
    expand.value = true;
  } else {
    navMenuRef.value.classList.add('show')
    expand.value = false;
  }
}

const isCollapse = ref(true)
const handleOpen = (key, keyPath) => {
  console.log(key, keyPath)
}
const handleClose = (key, keyPath) => {
  console.log(key, keyPath)
}

const subscribe = () => {
  console.log('subscribe')
}

const handleClick = () => {
  chrome.tabs.query({ active: true }, (tabs) => {

    // 策略
    const data = {}

    // 发送策略
    chrome.tabs.sendMessage(tabs[0].id, {
      action: "greet",
      data
    }, (response) => {
      if (chrome.runtime.lastError) {
        console.error("[quick-form] message send error:", chrome.runtime.lastError);
        return;
      }
      console.log("[quick-form] recived message from content script:", response);
    });
  });
}
</script>

<style scoped lang="scss">
.el-menu-vertical-demo:not(.el-menu--collapse) {
  width: 200px;
  min-height: 400px;
}


.popup {
  height: 100%;
  width: 100%;
  box-sizing: border-box;

  display: flex;
  flex-direction: column;

  .header {
    height: 60px;
    width: 100%;

    display: flex;
    align-items: center;
    justify-content: space-between;

    .logo {
      width: 200px;

      display: flex;
      justify-content: left;
      align-items: center;

      span {
        color: black;
        font-weight: 700;
        margin-left: 10px;
        font-size: 1.3em;
        white-space: nowrap;
      }
    }

    .nav-bar {
      margin-right: 20px;
      display: flex;
      align-items: center;

      .menu {
        display: flex;
        align-items: center;
        gap: 20px;

        a {
          cursor: pointer;
        }
      }

      .expand-menu {
        display: none;
      }
    }
  }

  .main {
    flex-grow: 1;
  }
}

@media (max-width: 400px) {
  .popup {
    height: 600px;
    width: 400px;

    display: flex;
    flex-direction: column;

    .header {
      height: 60px;
      width: 100%;

      display: flex;
      align-items: center;
      justify-content: space-between;

      .logo {
        width: 200px;

        display: flex;
        justify-content: left;
        align-items: center;

        span {
          color: black;
          font-weight: 700;
          margin-left: 10px;
          font-size: 1.3em;
          white-space: nowrap;
        }
      }

      .nav-bar {
        margin-right: 20px;
        display: flex;
        align-items: center;

        .menu {
          display: flex;
          flex-direction: column;
          justify-content: start;
          align-items: start;
          gap: 0;

          position: absolute;
          top: 20%;
          right: -200px;
          width: 180px;

          opacity: 0;
          transition: all 0.3s;

          padding: 10px 20px;

          box-shadow: 0 0 20px rgba($color: #333333, $alpha: 1.0);
          border-radius: 10px;
          background: #575757;

          a {
            width: auto;
            cursor: pointer;
            margin: 10px 0;
            padding: 10px 22px;
            z-index: 1024;
            background-color: #556680;
            border-radius: 10px;
            box-shadow: 10px 10px 20px rgba($color: #4d3434, $alpha: 0.5);

            :last-of-type {
              margin-bottom: 20px;
            }
          }

          &.show {
            display: flex;
            height: 260px;
            transform: translateX(-210px);
            opacity: 1;
          }
        }

        .expand-menu {
          display: flex;
          cursor: pointer;

          padding: 5px 10px;
          border-radius: 10px;
          background: #313131;
        }

      }
    }

    .main {
      flex-grow: 1;
    }
  }
}


.menu-bar {
  padding: 0;
  background-color: #224b5f;
  width: 100%;

  display: flex;
}

.menu-bar {
  .menu {
    height: 100%;
    width: 100%;

    display: flex;
    flex-grow: 1;
    justify-content: end;
    align-items: center;
  }
}

.menu-tab {
  font-weight: 500;
}
</style>