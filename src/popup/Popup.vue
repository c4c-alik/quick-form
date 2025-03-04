<template>
  <div class="popup orange-border" id="app">

    <div class="header green-border">

      <div class="logo pink-border">
        <img src="../../public/icons/icon48.png" alt="Quick Form"/>
        <span>Quick-Form</span>
      </div>

      <div class="nav-bar">
        <div class="menu" ref="navMenuRef">
          <router-link class="link" to="/config">
            <svg t="1741071641839" class="icon" viewBox="0 0 1024 1024" version="1.1" xmlns="http://www.w3.org/2000/svg"
                 p-id="4865" data-darkreader-inline-fill="" width="20" height="20">
              <path
                  d="M508.472 383.852c67.346 0 122.15 54.805 122.15 122.15s-54.804 122.15-122.15 122.15-122.15-54.805-122.15-122.15 54.805-122.15 122.15-122.15m0-54.289c-97.448 0-176.439 78.99-176.439 176.44s78.99 176.438 176.44 176.438 176.438-78.99 176.438-176.439-78.99-176.439-176.439-176.439m436.186 284.16c7.758-33.082 11.71-67.147 11.71-101.722 0-34.575-3.952-68.64-11.71-101.722-3.425-14.602-18.038-23.664-32.64-20.24-14.603 3.425-23.665 18.039-20.24 32.641 6.806 29.024 10.276 58.927 10.276 89.321s-3.47 60.297-10.276 89.32c-3.425 14.603 5.637 29.217 20.24 32.641 14.602 3.425 29.215-5.637 32.64-20.24z m-32.086 20.848c1.718 0 3.155 0.026 4.466 0.083 14.985 0.652 27.66-10.967 28.312-25.952 0.651-14.984-10.968-27.66-25.952-28.311a155.244 155.244 0 0 0-6.826-0.134c-14.999 0-27.157 12.158-27.157 27.157 0 14.998 12.158 27.157 27.157 27.157z m-88.67 163.374c-11.086-17.03-17.072-36.87-17.072-57.632 0-58.4 47.342-105.742 105.742-105.742 14.998 0 27.157-12.159 27.157-27.157 0-14.999-12.159-27.158-27.157-27.158-88.397 0-160.057 71.66-160.057 160.057 0 31.37 9.088 61.489 25.87 87.265 8.183 12.57 25.006 16.126 37.576 7.942 12.57-8.183 16.125-25.006 7.942-37.575z m-183.785 139.66c67.576-20.297 129.146-56.495 179.854-105.271 10.809-10.398 11.143-27.59 0.745-38.4s-27.59-11.142-38.4-0.744c-44.525 42.83-98.555 74.595-157.823 92.395-14.364 4.314-22.512 19.457-18.197 33.821 4.314 14.365 19.456 22.512 33.821 18.198z m-223.82-14.449c17.308-36.785 54.332-60.762 95.704-60.762 41.38 0 78.426 23.984 95.731 60.762 6.386 13.572 22.564 19.397 36.135 13.012 13.572-6.386 19.397-22.564 13.012-36.135C630.696 844.386 574.615 808.08 512 808.08c-62.61 0-118.666 36.302-144.85 91.953-6.386 13.57-0.56 29.75 13.01 36.135 13.572 6.385 29.75 0.56 36.136-13.012zM205.25 833.495c50.49 48.178 111.615 83.952 178.655 104.107 14.364 4.318 29.508-3.825 33.826-18.189 4.319-14.363-3.825-29.508-18.188-33.826-58.81-17.68-112.458-49.078-156.796-91.387-10.851-10.354-28.041-9.952-38.396 0.9s-9.952 28.04 0.9 38.395zM113.276 634.57c58.4 0 105.742 47.342 105.742 105.742 0 21.123-6.193 41.291-17.634 58.497-8.304 12.49-4.912 29.347 7.577 37.652 12.49 8.304 29.347 4.912 37.652-7.577 17.32-26.047 26.72-56.662 26.72-88.572 0-88.397-71.66-160.056-160.057-160.056-14.998 0-27.157 12.159-27.157 27.157s12.159 27.157 27.157 27.157z m-5.974 0.15c1.83-0.101 3.809-0.15 5.974-0.15 14.999 0 27.158-12.159 27.158-27.157 0-14.999-12.16-27.158-27.158-27.158-3.112 0-6.073 0.073-8.954 0.231-14.976 0.823-26.45 13.63-25.627 28.607 0.823 14.976 13.63 26.45 28.607 25.626zM79.37 410.202c-7.77 33.163-11.736 67.251-11.736 101.798S71.6 580.636 79.37 613.8c3.422 14.603 18.034 23.667 32.637 20.246 14.603-3.422 23.667-18.034 20.246-32.637-6.822-29.115-10.305-59.046-10.305-89.407 0-30.361 3.483-60.292 10.305-89.407 3.422-14.603-5.643-29.215-20.246-32.637-14.603-3.421-29.215 5.643-32.637 20.246z m33.906-20.772c-2.165 0-4.144-0.049-5.974-0.15-14.977-0.822-27.784 10.651-28.607 25.627-0.823 14.976 10.65 27.784 25.627 28.607 2.88 0.158 5.842 0.23 8.954 0.23 14.999 0 27.158-12.158 27.158-27.157 0-14.998-12.16-27.157-27.158-27.157z m88.108-164.239c11.443 17.208 17.634 37.377 17.634 58.524 0 58.393-47.335 105.715-105.742 105.715-14.998 0-27.157 12.159-27.157 27.157 0 14.999 12.159 27.158 27.157 27.158 88.401 0 160.057-71.636 160.057-160.03 0-31.933-9.398-62.548-26.72-88.598-8.305-12.49-25.162-15.882-37.652-7.577s-15.881 25.162-7.577 37.651zM383.905 86.4c-67.04 20.155-128.166 55.93-178.655 104.107-10.85 10.355-11.253 27.545-0.899 38.396 10.355 10.851 27.545 11.254 38.396 0.9 44.338-42.31 97.986-73.708 156.796-91.388 14.363-4.318 22.507-19.463 18.188-33.826-4.318-14.364-19.462-22.507-33.826-18.189z m223.827 14.446c-17.303 36.775-54.348 60.762-95.704 60.762-41.396 0-78.421-23.974-95.73-60.762-6.386-13.572-22.565-19.397-36.136-13.011-13.571 6.385-19.397 22.564-13.01 36.135 26.186 55.654 82.244 91.952 144.877 91.952 62.59 0 118.67-36.31 144.85-91.952 6.385-13.572 0.56-29.75-13.011-36.135-13.572-6.386-29.75-0.56-36.136 13.01z m212.233 90.817c-50.705-48.745-112.27-84.94-179.838-105.262-14.363-4.32-29.508 3.822-33.828 18.185s3.822 29.508 18.185 33.828c59.273 17.827 113.31 49.596 157.839 92.404 10.812 10.395 28.004 10.056 38.399-0.757s10.055-28.004-0.757-38.398z m92.607 197.768c-58.407 0-105.742-47.322-105.742-105.715 0-20.786 5.985-40.627 17.073-57.658 8.183-12.57 4.627-29.393-7.942-37.576-12.57-8.184-29.393-4.628-37.576 7.942-16.784 25.78-25.87 55.9-25.87 87.292 0 88.394 71.656 160.03 160.057 160.03 14.998 0 27.157-12.159 27.157-27.158 0-14.998-12.159-27.157-27.157-27.157z m4.466-0.083c-1.31 0.057-2.748 0.083-4.466 0.083-14.999 0-27.157 12.159-27.157 27.158 0 14.998 12.158 27.157 27.157 27.157 2.451 0 4.652-0.04 6.825-0.134 14.985-0.652 26.604-13.327 25.952-28.312-0.651-14.984-13.326-26.603-28.31-25.952z"
                  p-id="4866" fill="#707070" data-darkreader-inline-fill=""
                  style="--darkreader-inline-fill: var(--darkreader-background-707070, #677074);"></path>
            </svg>
            Config
          </router-link>
          <router-link class="link" to="/about">
            <svg t="1741071593354" class="icon" viewBox="0 0 1024 1024" version="1.1" xmlns="http://www.w3.org/2000/svg"
                 p-id="3508" data-darkreader-inline-fill="" width="20" height="20">
              <path
                  d="M511.2 920.8c225.6 0 409.1-183.5 409.1-409.1S736.8 102.6 511.2 102.6C285.5 102.6 102 286.1 102 511.7s183.5 409.1 409.2 409.1m0 96.3C232 1017.1 5.8 790.8 5.8 511.7 5.8 232.5 232 6.3 511.2 6.3c279.1 0 505.4 226.3 505.4 505.4s-226.3 505.4-505.4 505.4z"
                  fill="#707070" p-id="3509" data-darkreader-inline-fill=""
                  style="--darkreader-inline-fill: var(--darkreader-background-707070, #677074);"></path>
              <path
                  d="M570.3 222.6c35.7 2 63.1 34.2 61.1 71.7-1.9 37.6-32.5 66.3-68.2 64.3s-63.1-34.1-61.1-71.7c1.9-37.6 32.5-66.3 68.2-64.3zM409.5 514.8S535 418.1 576.1 437c41 18.8-14.5 138-18.5 155.6-4.1 17.6-30.1 152.6 55.5 77.8 0 0 42.8-29.8-18.5 38.9s-138.8 90.6-148.1 38.9c-7-38.9 29.7-180.2 37-233.4 2.4-17.4-18.5 0-18.5 0s-60.2 44.4-74 19.5c-2.2-4 12.6-16.2 18.5-19.5z"
                  fill="#707070" p-id="3510" data-darkreader-inline-fill=""
                  style="--darkreader-inline-fill: var(--darkreader-background-707070, #677074);"></path>
            </svg>
            About
          </router-link>
          <a class="link" @click="subscribe">
            <svg t="1741071857571" class="icon" viewBox="0 0 1024 1024" version="1.1" xmlns="http://www.w3.org/2000/svg"
                 p-id="6188" data-darkreader-inline-fill="" width="20" height="20">
              <path
                  d="M624.112 547.68c9.76-8.768 15.888-21.52 15.888-35.68s-6.144-26.896-15.888-35.68l-160-144a48 48 0 0 0-64.224 71.36L466.912 464H176a48 48 0 1 0 0 96h290.912l-67.024 60.32a48 48 0 1 0 64.224 71.36l160-144zM896 510.912V142.96a48 48 0 0 0-48-48H608a48 48 0 1 0 0 96h192v640H608a48 48 0 1 0 0 96h240a48 48 0 0 0 48-48V510.992v-0.048-0.032z"
                  p-id="6189" fill="#707070" data-darkreader-inline-fill=""
                  style="--darkreader-inline-fill: var(--darkreader-background-707070, #677074);"></path>
            </svg>
            Login
          </a>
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
import {ref} from 'vue'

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
  chrome.tabs.query({active: true}, (tabs) => {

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

        .link {
          cursor: pointer;

          display: flex;
          align-items: center;
          gap: 5px;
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

      position: relative;

      display: flex;
      align-items: center;
      justify-content: end;

      .logo {
        width: 48px;

        display: flex;
        justify-content: left;
        align-items: center;

        position: absolute;
        left: 50%;
        transform: translate(-50%, 0);

        span {
          display: none;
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

          margin-right: 5px;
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