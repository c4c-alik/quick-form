import { createRouter, createWebHashHistory } from 'vue-router'

// 定义路由
const routes = [
    {
        path: '/',
        redirect: '/config/strategy'
    },
    {
        path: '/home',
        name: 'Home',
        component: () => import('../views/home')
    },
    {
        path: '/config',
        name: 'Config',
        component: () => import('../views/config'),
        redirect: '/config/strategy',
        children: [
            {
                path: 'strategy',
                name: 'Strategy',
                component: () => import('../views/config/strategy/index.vue')
            },
            {
                path: 'labeltype',
                name: 'LabelType',
                component: () => import('../views/config/labeltype/index.vue')
            },
        ]
    },
    {
        path: '/about',
        name: 'About',
        component: () => import('../views/about')
    },
    {
        // 捕获所有未匹配的路由，并重定向到404页面
        path: '/:pathMatch(.*)*',
        name: 'NotFound',
        component: () => import('../pages/404.vue'),
    },
]

// 创建路由实例并传递 `routes` 配置
const router = createRouter({
    history: createWebHashHistory(process.env.BASE_URL),
    routes
})

export default router
