import ProductDetails from '@/components/products/ProductDetails.vue';
import ProductForm from '@/components/products/ProductForm.vue';
import ProductsList from '@/components/products/ProductsList.vue';
import StoresForm from '@/components/stores/StoresForm.vue';
import StoresInventory from '@/components/stores/StoresInventory.vue';
import StoresList from '@/components/stores/StoresList.vue';
import { createRouter, createWebHistory } from 'vue-router';


const routes = [
    { path: '/', component: ProductsList },
    { path: '/products', component: ProductsList },
    { path: '/products/:id', component: ProductDetails, props: true },
    { path: '/add-product', component: ProductForm },
    { path: '/products/edit/:id', component: ProductForm, props: true },
    { path: '/stores/create', component: StoresForm },
    { path: '/stores/', component: StoresList, props: true },
    { path: '/stores/add-inventories/:id', component: StoresInventory, props: true },
    { path: '/:pathMatch(.*)*', redirect: '/' }
]

const router = createRouter({
    history: createWebHistory(),
    routes
});

export default router;