<template>
    <v-card elevation="0" class="pa-6 border rounded-xl">

        <!-- Title -->
        <v-card-title class="text-h5 mb-4">
            Product Details
        </v-card-title>

        <!-- Back button -->
        <v-btn variant="tonal" color="primary" class="mb-4" @click="$router.push('/products')">
            <v-icon start>mdi-arrow-left</v-icon>
            Back to Products
        </v-btn>

        <!-- Loading State -->
        <v-alert type="info" v-if="!product">Loading product details...</v-alert>

        <!-- Product Details -->
        <v-list v-else>
            <v-list-item>
                <v-list-item-title><strong>Name:</strong> {{ product.name }}</v-list-item-title>
            </v-list-item>

            <v-divider></v-divider>

            <v-list-item>
                <v-list-item-title><strong>Price:</strong> {{ product.price }}</v-list-item-title>
            </v-list-item>

            <v-divider></v-divider>

            <v-list-item>
                <v-list-item-title>
                    <strong>Category:</strong>
                    {{ product.category?.name }} (ID: {{ product.category?.id }})
                </v-list-item-title>
            </v-list-item>



        </v-list>
    </v-card>
</template>

<script setup>
import { onMounted, ref } from 'vue';
import axios from 'axios';

const product = ref(null);

const props = defineProps({
    id: { type: Number, required: true }
})

onMounted(async () => {
    try {
        const response = await axios.get(`https://localhost:7149/api/products/${props.id}`);
        product.value = response.data;
    } catch (error) {
        console.error("Error fetching product details:", error);
    }
});
</script>

<style scoped>
.border {
    border: 1px solid #ddd !important;
}
</style>
