import { createRouter, createWebHistory } from 'vue-router'

import Dlinnye from '../views/Dlinnye.vue'
import Film from '../views/Film.vue'
import Izbrannoe from '../views/Izbrannoe.vue'
import Katalog from '../views/Katalog.vue'
import Novinki from '../views/Novinki.vue'
import OProekte from '../views/OProekte.vue'
import Pozzhe from '../views/Pozzhe.vue'
import Serialy from '../views/Serialy.vue'
import Statistika from '../views/Statistika.vue'
import Top from '../views/Top.vue'
import Zhanr from '../views/Zhanr.vue'
import Zhanry from '../views/Zhanry.vue'

export const router = createRouter({
  history: createWebHistory(),
  routes: [
    { path: '/', name: 'katalog', component: Katalog },
    { path: '/film/:id', name: 'film', component: Film },
    { path: '/izbrannoe', name: 'izbrannoe', component: Izbrannoe },
    { path: '/pozzhe', name: 'pozzhe', component: Pozzhe },
    { path: '/zhanry', name: 'zhanry', component: Zhanry },
    { path: '/zhanr/:name', name: 'zhanr', component: Zhanr },
    { path: '/top', name: 'top', component: Top },
    { path: '/novinki', name: 'novinki', component: Novinki },
    { path: '/dlinnye', name: 'dlinnye', component: Dlinnye },
    { path: '/serialy', name: 'serialy', component: Serialy },
    { path: '/statistika', name: 'statistika', component: Statistika },
    { path: '/oproekte', name: 'oproekte', component: OProekte },
  ],
})
