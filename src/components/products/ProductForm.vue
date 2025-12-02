<template>
    <v-card class="pa-6" elevation="0">
        <v-card-title class="text-h5 mb-4">
            {{ props.id ? "Edit Product" : "Add Product" }}
        </v-card-title>
        <v-alert type="info" class="mb-4" v-if="message">
            {{ message }}
        </v-alert>
        <v-alert type="error" class="mb-4" v-if="errorMessage">
            {{ errorMessage }}
        </v-alert>
        <v-form @submit.prevent="submitForm">
            <v-row dense>
                <v-col cols="12">
                    <v-text-field label="Product Name" v-model="product.name" variant="outlined" density="comfortable"
                        required></v-text-field>
                </v-col>
                <v-col cols="12">
                    <v-text-field label="Price" v-model="product.price" type="number" variant="outlined"
                        density="comfortable" required></v-text-field>
                </v-col>
                <v-col cols="12">
                    <v-select :items="categories" item-title="name" item-value="id" v-model="product.categoryId"
                        label="Category" variant="outlined" density="comfortable" required></v-select>
                </v-col>
            </v-row>
            <v-btn type="submit" color="primary" class="mt-4" block size="large">
                {{ props.id ? "Update Product" : "Save Product" }}
            </v-btn>
        </v-form>

    </v-card>
</template>


<script setup>
import { onMounted, ref } from 'vue';
import axios from 'axios';

const props = defineProps({
    id: { type: Number, required: false }
});

const categories = ref([]);
const product = ref({
    name: '',
    price: 0,
    categoryId: null
});
const message = ref('');
const errorMessage = ref('');

onMounted(async () => {
    try {
        let response = await axios.get('https://localhost:7149/api/categories');
        categories.value = response.data;
        console.log(props.id);
        if (props.id) {
            let prodResponse = await axios.get(`https://localhost:7149/api/products/${props.id}`);
            product.value = {
                name: prodResponse.data.name,
                price: prodResponse.data.price,
                categoryId: prodResponse.data.category?.id || null
            };
        }
    } catch (error) {
        console.error("Error fetching categories:", error);
        errorMessage.value = 'Failed to load categories.';
    }
});

async function submitForm() {
    try {
        if (props.id) {
            product.value.id = props.id;
            let response = await axios.put(`https://localhost:7149/api/products/${props.id}`, product.value);
            console.log("Product updated:", response.data);
        } else {
            let response = await axios.post('https://localhost:7149/api/products', product.value);
            console.log("Product saved:", response.data);
        }
        // reset form
        product.value = {
            name: '',
            price: 0,
            categoryId: null
        };
        message.value = 'Product saved successfully!';
    } catch (error) {
        console.error("Error saving product:", error);
        errorMessage.value = 'Failed to save product.';
    }
};
</script>