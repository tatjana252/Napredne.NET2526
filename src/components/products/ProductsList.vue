<template>
    <v-card elevation="0" class="pa-4 border rounded-xl">

        <v-card-title class="text-h5 mb-4">
            Products
        </v-card-title>

        <v-table class="rounded-lg border">
            <thead class="bg-grey-lighten-3">
                <tr>
                    <th class="text-left">Product Name</th>
                    <th class="text-left">Category</th>
                    <th class="text-left">Details</th>
                    <th class="text-left">Edit</th>
                    <th class="text-left">Delete</th>
                </tr>
            </thead>

            <tbody>
                <tr v-for="product in products" :key="product.id" class="hover-row">
                    <td>{{ product.name }}</td>
                    <td>{{ product.categoryName }}</td>

                    <td>
                        <router-link :to="`/products/${product.id}`" class="link">
                            View Details
                        </router-link>
                    </td>

                    <td>
                        <router-link :to="`/products/edit/${product.id}`">
                            <v-btn icon="mdi-pencil" size="small" variant="text"></v-btn>
                        </router-link>
                    </td>

                    <td>
                        <v-btn icon="mdi-delete" size="small" variant="text" color="red"
                            @click="deleteProduct(product.id)"></v-btn>
                    </td>
                </tr>
            </tbody>
        </v-table>

    </v-card>
</template>


<script setup>
import axios from 'axios';
import { onMounted, ref } from 'vue';

const products = ref([]);

onMounted(async () => {
    try {
        let response = await axios.get('https://localhost:7149/api/products');
        products.value = response.data;
    } catch (error) {
        console.error("Error fetching products:", error);
    }
});

async function deleteProduct(id) {
    if (!confirm("Are you sure you want to delete this product?")) {
        return;
    }
    try {
        await axios.delete(`https://localhost:7149/api/products/${id}`);
        products.value = products.value.filter(product => product.id !== id);
    } catch (error) {
        console.error("Error deleting product:", error);
    }
}
</script>
<style scoped>
.border {
    border: 1px solid #ddd !important;
}

/* Hover highlight */
.hover-row:hover {
    background-color: #f6f6f6;
}

/* Lep link */
.link {
    text-decoration: none;
    color: #1565c0;
    font-weight: 500;
}
</style>
