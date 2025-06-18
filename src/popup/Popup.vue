<template>
    <div class="popup">

        <div class="header">

            <div class="logo">
                <img src="../../public/icons/icon48.png" alt="Quick Form"/>
                <span>Quick-Form</span>
            </div>

            <div class="nav-bar">

                <div class="other-menu">
                    <div class="other-menu-item" @click="openOptionsPage">
                        <div class="item-label">
                            <img src="../assets/svg/expand.svg" :alt="expand"/>
                        </div>
                    </div>
                    <div class="other-menu-item" @click="showLanguage">
                        <div class="item-label">
                            <img :src="languageIcon" :alt="language"/>
                            <svg t="1743746749899" class="icon" viewBox="0 0 1024 1024" version="1.1"
                                 xmlns="http://www.w3.org/2000/svg" p-id="36671" width="10" height="10">
                                <path
                                        d="M200.244254 256.000026C171.392145 256.000026 148.806558 290.905626 165.843663 316.012038 282.753452 487.978161 390.186299 640.98432 507.096088 812.886394 524.198469 838.056854 558.860165 838.377089 575.962546 813.206628 692.872333 641.240508 804.299456 489.387194 921.209248 317.357024 929.825715 304.739776 929.499334 292.378707 924.146682 282.387379 919.316237 267.912762 906.130432 256.000026 884.32816 256.000026L200.244254 256.000026Z"
                                        fill="#c2edce" p-id="36672"></path>
                            </svg>
                        </div>
                        <ul class="language-list" ref="languageListRef">
                            <li v-for="item in languageList" :key="item.name" @click="changeLanguage(item.name)">
                                <img :src="item.icon" :alt="item.name"/>
                            </li>
                        </ul>
                    </div>
                </div>

                <div class="menu" ref="navMenuRef">
                    <!-- <router-link class="link" to="/config" @click="chooseMenu">
                      <svg t="1741094811375" class="icon" viewBox="0 0 1024 1024" version="1.1" xmlns="http://www.w3.org/2000/svg"
                        p-id="4244" width="20" height="20">
                        <path d="M0 0h1024v1024H0z" fill="#388087" fill-opacity=".01" p-id="4245"></path>
                        <path
                          d="M512 972.8c-8.533333 0-17.066667-4.266667-21.333333-8.533333l-119.466667-119.466667H213.333333c-17.066667 0-34.133333-12.8-34.133333-34.133333v-157.866667l-119.466667-119.466667c-12.8-12.8-12.8-34.133333 0-46.933333l119.466667-119.466667V213.333333c0-17.066667 12.8-34.133333 34.133333-34.133333h157.866667l119.466667-119.466667c12.8-12.8 34.133333-12.8 46.933333 0l119.466667 119.466667H810.666667c17.066667 0 34.133333 12.8 34.133333 34.133333v157.866667l119.466667 119.466667c12.8 12.8 12.8 34.133333 0 46.933333l-119.466667 119.466667V810.666667c0 17.066667-12.8 34.133333-34.133333 34.133333h-157.866667l-119.466667 119.466667c-4.266667 4.266667-12.8 8.533333-21.333333 8.533333z m-264.533333-196.266667H384c8.533333 0 17.066667 4.266667 21.333333 8.533334l106.666667 106.666666 106.666667-106.666666c4.266667-4.266667 12.8-8.533333 21.333333-8.533334h136.533333V640c0-8.533333 4.266667-17.066667 8.533334-21.333333l106.666666-106.666667-106.666666-106.666667c-4.266667-4.266667-8.533333-12.8-8.533334-21.333333V247.466667H640c-8.533333 0-17.066667-4.266667-21.333333-8.533334L512 132.266667 405.333333 234.666667c-4.266667 8.533333-12.8 12.8-21.333333 12.8H247.466667V384c0 8.533333-4.266667 17.066667-8.533334 21.333333L132.266667 512l106.666666 106.666667c4.266667 4.266667 8.533333 12.8 8.533334 21.333333v136.533333z"
                          fill="#388087" p-id="4246"></path>
                        <path
                          d="M512 674.133333c-89.6 0-162.133333-72.533333-162.133333-162.133333 0-89.6 72.533333-162.133333 162.133333-162.133333 89.6 0 162.133333 72.533333 162.133333 162.133333 0 89.6-72.533333 162.133333-162.133333 162.133333z m0-256c-51.2 0-93.866667 42.666667-93.866667 93.866667 0 51.2 42.666667 93.866667 93.866667 93.866667 51.2 0 93.866667-42.666667 93.866667-93.866667 0-51.2-42.666667-93.866667-93.866667-93.866667z"
                          fill="#388087" p-id="4247"></path>
                      </svg>
                      {{ i18n('Config') }}
                    </router-link>
                    <a class="link" @click="subscribe">
                      <svg t="1741071593354" class="icon" viewBox="0 0 1024 1024" version="1.1" xmlns="http://www.w3.org/2000/svg"
                        p-id="3508" data-darkreader-inline-fill="" width="20" height="20">
                        <path
                          d="M511.2 920.8c225.6 0 409.1-183.5 409.1-409.1S736.8 102.6 511.2 102.6C285.5 102.6 102 286.1 102 511.7s183.5 409.1 409.2 409.1m0 96.3C232 1017.1 5.8 790.8 5.8 511.7 5.8 232.5 232 6.3 511.2 6.3c279.1 0 505.4 226.3 505.4 505.4s-226.3 505.4-505.4 505.4z"
                          fill="#388087" p-id="3509" data-darkreader-inline-fill=""
                          style="--darkreader-inline-fill: var(--darkreader-background-388087, #677074);"></path>
                        <path
                          d="M570.3 222.6c35.7 2 63.1 34.2 61.1 71.7-1.9 37.6-32.5 66.3-68.2 64.3s-63.1-34.1-61.1-71.7c1.9-37.6 32.5-66.3 68.2-64.3zM409.5 514.8S535 418.1 576.1 437c41 18.8-14.5 138-18.5 155.6-4.1 17.6-30.1 152.6 55.5 77.8 0 0 42.8-29.8-18.5 38.9s-138.8 90.6-148.1 38.9c-7-38.9 29.7-180.2 37-233.4 2.4-17.4-18.5 0-18.5 0s-60.2 44.4-74 19.5c-2.2-4 12.6-16.2 18.5-19.5z"
                          fill="#388087" p-id="3510" data-darkreader-inline-fill=""
                          style="--darkreader-inline-fill: var(--darkreader-background-388087, #677074);"></path>
                      </svg>
                      {{ i18n('About') }}
                    </a> -->
                    <!-- <router-link class="link" to="/about" @click="chooseMenu">
                      <svg t="1741071593354" class="icon" viewBox="0 0 1024 1024" version="1.1" xmlns="http://www.w3.org/2000/svg"
                        p-id="3508" data-darkreader-inline-fill="" width="20" height="20">
                        <path
                          d="M511.2 920.8c225.6 0 409.1-183.5 409.1-409.1S736.8 102.6 511.2 102.6C285.5 102.6 102 286.1 102 511.7s183.5 409.1 409.2 409.1m0 96.3C232 1017.1 5.8 790.8 5.8 511.7 5.8 232.5 232 6.3 511.2 6.3c279.1 0 505.4 226.3 505.4 505.4s-226.3 505.4-505.4 505.4z"
                          fill="#388087" p-id="3509" data-darkreader-inline-fill=""
                          style="--darkreader-inline-fill: var(--darkreader-background-388087, #677074);"></path>
                        <path
                          d="M570.3 222.6c35.7 2 63.1 34.2 61.1 71.7-1.9 37.6-32.5 66.3-68.2 64.3s-63.1-34.1-61.1-71.7c1.9-37.6 32.5-66.3 68.2-64.3zM409.5 514.8S535 418.1 576.1 437c41 18.8-14.5 138-18.5 155.6-4.1 17.6-30.1 152.6 55.5 77.8 0 0 42.8-29.8-18.5 38.9s-138.8 90.6-148.1 38.9c-7-38.9 29.7-180.2 37-233.4 2.4-17.4-18.5 0-18.5 0s-60.2 44.4-74 19.5c-2.2-4 12.6-16.2 18.5-19.5z"
                          fill="#388087" p-id="3510" data-darkreader-inline-fill=""
                          style="--darkreader-inline-fill: var(--darkreader-background-388087, #677074);"></path>
                      </svg>
                      {{ i18n('About') }}
                    </router-link> -->
                    <a class="link" @click="subscribe" v-if="isLogin">
                        <svg t="1741071857571" class="icon" viewBox="0 0 1024 1024" version="1.1"
                             xmlns="http://www.w3.org/2000/svg"
                             p-id="6188" data-darkreader-inline-fill="" width="20" height="20">
                            <path
                                    d="M624.112 547.68c9.76-8.768 15.888-21.52 15.888-35.68s-6.144-26.896-15.888-35.68l-160-144a48 48 0 0 0-64.224 71.36L466.912 464H176a48 48 0 1 0 0 96h290.912l-67.024 60.32a48 48 0 1 0 64.224 71.36l160-144zM896 510.912V142.96a48 48 0 0 0-48-48H608a48 48 0 1 0 0 96h192v640H608a48 48 0 1 0 0 96h240a48 48 0 0 0 48-48V510.992v-0.048-0.032z"
                                    p-id="6189" fill="#388087" data-darkreader-inline-fill=""
                                    style="--darkreader-inline-fill: var(--darkreader-background-388087, #677074);"></path>
                        </svg>
                        {{ i18n('Login') }}
                    </a>
                    <a class="link" v-else>
                        {{ userInfo.name }}
                    </a>
                </div>

                <!-- <div class="expand-menu" @click="expandMenuToggle">
                  <svg v-if="!expand" t="1739884575352" class="icon" viewBox="0 0 1024 1024" version="1.1"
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
                </div> -->
            </div>
        </div>
        <div class="main">
            <router-view></router-view>
        </div>
    </div>
</template>

<script lang="ts" setup>
import {computed, onMounted, ref, Ref} from 'vue'
import {getLocal, i18n, setLocal} from '@/i18n'
import {isBlank} from '@/utils/StrUtils'
import {useRouter} from 'vue-router'
import {getUserInfo} from "@/auth/auth_storage";
import {UserInfo} from "@/model/auth_model";

const router = useRouter()
const navMenuRef = ref(null)
const languageListRef = ref(null)
const expand = ref(false)
const localLanguage = ref(getLocal())
const isLogin: Ref<boolean> = ref(false)
const userInfo: Ref<UserInfo> = ref({} as UserInfo)

const languageList = ref([
    {
        name: 'en-us',
        label: 'English',
        icon: ''
    },
    {
        name: 'zh-cn',
        label: '中文',
        icon: ''
    }
])
console.log('i am popup')
const languageIcon = computed(() => {
    if (isBlank(localLanguage.value)) {
        return ''
    }
    return languageList.value.find(item => item.name === localLanguage.value).icon
})

const showLanguage = (() => {
    if (languageListRef.value.classList.contains('show')) {
        languageListRef.value.classList.remove('show')
    } else {
        languageListRef.value.classList.add('show')
    }
})

const loadIcon = async (name) => {
    const module = await import(`../assets/svg/${name}.svg`);
    languageList.value.find(item => item.name === name).icon = module.default
};

const changeLanguage = async (name) => {
    await setLocal(name)
}

const chooseMenu = () => {
    if (navMenuRef.value.classList.contains('show')) {
        expandMenuToggle()
    }
}

const expandMenuToggle = () => {
    if (navMenuRef.value.classList.contains('show')) {
        navMenuRef.value.classList.remove('show')
        expand.value = false;
    } else {
        navMenuRef.value.classList.add('show')
        expand.value = true;
    }
}

const openOptionsPage = () => {

    // 创建媒体查询检测器（完全对应 CSS 的 max-width: 560px）
    const mediaQuery = window.matchMedia('(max-width: 560px)');

    // 立即判断当前状态
    if (mediaQuery.matches) {
        if (process.env.VUE_APP_CHROME_DEV) {
            router.push('/options.html')
        } else {
            // 获取 Options 页面的完整 URL
            const optionsUrl = chrome.runtime.getURL('options.html');
            // 在新标签页中打开
            chrome.tabs.create({url: optionsUrl});
        }
    }
}

const subscribe = () => {
    window.open('http://localhost:3001/quickform/login', '_blank')
}

onMounted(async () => {

    // 国际化相关
    languageList.value.forEach(async (item) => {
        await loadIcon(item.name)
    })

    // 登陆信息获取
    const _userInfo = await getUserInfo()
    if (_userInfo) {
        isLogin.value = true
        userInfo.value = _userInfo
    } else {
        isLogin.value = false
        userInfo.value = null
    }
})
</script>

<style scoped lang="scss">
.popup {
  height: 100vh;
  width: 100%;
  box-sizing: border-box;

  display: flex;
  flex-direction: column;

  .header {
    height: 60px;
    width: 100%;
    background-color: $header-bg-color;
    color: $font-color;

    display: flex;
    align-items: center;
    justify-content: space-between;

    .logo {
      width: 200px;
      margin-left: 10px;

      display: flex;
      justify-content: left;
      align-items: center;

      span {
        color: $font-color;
        font-weight: 700;
        margin-left: 10px;
        font-size: 1.3em;
        white-space: nowrap;
      }
    }

    .nav-bar {
      margin-right: 10px;
      display: flex;
      align-items: center;

      .menu {
        display: flex;
        align-items: center;
        gap: 6px;

        .link {
          cursor: pointer;
          color: $dark-font-color;
          background-color: $btn-bg-color;
          border: 1px solid $btn-bg-color;

          padding: 6px 12px;
          border-radius: 10px;
          box-shadow: 5px 5px 5px rgba($color: #696969, $alpha: 0.5);

          display: flex;
          align-items: center;
          gap: 5px;

          &:hover {
            background-color: $color-4-hover;
            transition: background-color 0.2s ease-in;
            box-shadow: 5px 5px 5px rgba($color: #696969, $alpha: 0.5);
          }
        }
      }

      .other-menu {
        margin-right: 6px;
        display: flex;
        gap: 2px;

        .other-menu-item {
          cursor: pointer;
          color: $color-4;
          padding: 5px 10px;

          position: relative;

          &:hover {
            background-color: $color-2;
            transition: background-color 0.2s ease-in;
            border-radius: 5px;
            box-shadow: 0 0 0 rgba($color: #696969, $alpha: 0.5);
          }

          .item-label {
            display: flex;
            align-items: center;
            gap: 5px;

            img {
              cursor: pointer;
            }
          }

          .language-list {
            display: none;
            z-index: 1024;

            position: absolute;
            top: 36px;
            right: -3px;
            width: 64px;
            height: 67px;

            box-shadow: 0 0 20px rgba($color: #c5c5c5, $alpha: 1.0);
            border-radius: 10px;
            background: $color-6;
            border: 2px solid $color-5;

            box-sizing: border-box;
            list-style: none;
            padding: 6px 10px !important;
            margin: 0 !important;

            li {
              list-style: none;
              padding: 0;
              margin: 0;

              display: flex;
              align-content: center;
              justify-content: center;

              &:hover {
                background-color: $color-5;
                transition: background-color 0.1s ease-in;
                box-shadow: 5px 5px 5px rgba($color: #696969, $alpha: 0.5);
                border-radius: 3px;
              }

              &:not(:first-child) {
                margin-top: 5px;
              }
            }

            &.show {
              display: block;
            }
          }
        }
      }

      .expand-menu {
        display: none;
      }
    }
  }

  .main {
    box-sizing: border-box;
    flex-grow: 1;
  }
}

@media (max-width: 560px) {
  .popup {
    height: 600px;
    width: 560px;
    box-sizing: border-box;

    display: flex;
    flex-direction: column;

    .header {
      height: 60px;
      width: 100%;

      position: relative;

      display: flex;
      align-items: center;
      justify-content: space-between;

      .logo span {
        display: none;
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

          position: fixed;
          top: 65px;
          right: -200px;
          width: 120px;

          opacity: 0;
          transition: all 0.3s ease-out;

          padding: 10px 20px;

          box-shadow: 0 0 20px rgba($color: #c5c5c5, $alpha: 1.0);
          border-radius: 10px;
          background: $color-1;

          .link {
            width: 75px;
            cursor: pointer;
            margin: 10px 0;
            padding: 10px 22px;
            z-index: 1024;
            color: $dark-font-color;
            background-color: $color-4;
            border-radius: 10px;
            box-shadow: 10px 10px 20px rgba($color: #696969, $alpha: 0.5);

            &:last-of-type {
              margin-bottom: 20px;
            }
          }

          &.show {
            height: 260px;
            transform: translateX(-210px);
            opacity: 1;
            z-index: 1024;
          }
        }

        .expand-menu {
          display: flex;
          cursor: pointer;

          margin-right: 5px;
          padding: 5px 10px;
          border-radius: 10px;
          background: $color-6;
        }

      }
    }
  }
}
</style>
