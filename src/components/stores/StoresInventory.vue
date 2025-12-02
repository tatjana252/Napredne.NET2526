<template>
    <v-card elevation="0" class="pa-6 border rounded-xl">

        <!-- HEADER -->
        <div class="mb-6">
            <div v-if="store">
                <h3 class="text-h5 font-weight-bold mb-1">
                    <v-icon class="mr-2">mdi-store</v-icon>
                    {{ store.name }}
                </h3>

                <p class="text-subtitle-1 text-grey-darken-1">
                    <v-icon size="18" class="mr-1">mdi-map-marker</v-icon>
                    {{ store.address }}
                </p>
            </div>
        </div>

        <v-divider class="my-4"></v-divider>

        <!-- SECTION TITLE -->
        <div class="text-h6 font-weight-medium mb-4">
            <v-icon class="mr-2">mdi-package-variant-closed</v-icon>
            Add Inventory Item
        </div>

        <!-- PRODUCT SELECT -->
        <v-select v-model="selectedProduct" :items="products" item-title="name" item-value="id" label="Select Product"
            variant="outlined" density="comfortable" class="mb-4" />

        <!-- QUANTITY -->
        <v-text-field v-model.number="selectedQuantity" type="number" label="Quantity" variant="outlined"
            density="comfortable" class="mb-4" />

        <!-- ADD BUTTON -->
        <v-btn color="primary" class="mb-6" @click="addInventoryItem" :disabled="!selectedProduct || !selectedQuantity">
            <v-icon start>mdi-plus-box</v-icon>
            Add Item
        </v-btn>

        <!-- INVENTORY LIST -->
        <div class="text-h6 font-weight-medium mb-3" v-if="inventory.length">
            <v-icon class="mr-2">mdi-playlist-check</v-icon>
            Inventory List
        </div>

        <v-table v-if="inventory.length" class="border rounded-lg">
            <thead class="bg-grey-lighten-3">
                <tr>
                    <th>Product</th>
                    <th style="width: 120px;">Quantity</th>
                    <th style="width: 60px;"></th>
                </tr>
            </thead>

            <tbody>
                <tr v-for="item in inventory" :key="item.productId" class="hover-row">
                    <td>{{ item.productName }}</td>
                    <td>{{ item.quantity }}</td>

                    <td>
                        <v-btn icon="mdi-delete" size="small" variant="text" color="red"
                            @click="removeInventoryItem(item.productId)"></v-btn>
                    </td>
                </tr>
            </tbody>
        </v-table>

        <!-- EMPTY STATE -->
        <div v-else class="text-center text-grey-darken-1 py-8">
            <v-icon size="40" class="mb-2" color="grey-darken-1">
                mdi-package-off
            </v-icon>
            <div>No inventory items added yet.</div>
        </div>

        <!-- SAVE BUTTON -->
        <v-btn color="green" block class="mt-8" size="large" @click="submitForm">
            <v-icon start>mdi-content-save</v-icon>
            Save Inventories
        </v-btn>

    </v-card>
</template>




<script setup>
import axios from 'axios';
import { onMounted, ref, defineProps } from 'vue';

const products = ref([]);
const store = ref({});
const inventory = ref([]);

const selectedProduct = ref(null);
const selectedQuantity = ref(null);

const props = defineProps({
    id: { type: Number, required: true }
})

onMounted(async () => {
    try {
        const response = await axios.get('https://localhost:7149/api/products');
        products.value = response.data;

        const storeResponse = await axios.get(`https://localhost:7149/api/stores/${props.id}`);
        store.value = storeResponse.data;
    } catch (error) {
        console.error("Error fetching products:", error);
    }
});

function addInventoryItem() {
    const prod = products.value.find(p => p.id === selectedProduct.value);
    if (!prod) return;
    if (inventory.value.some(i => i.productId === prod.id)) return;

    inventory.value.push({
        productId: prod.id,
        productName: prod.name,
        quantity: selectedQuantity.value
    });
    selectedProduct.value = null;
    selectedQuantity.value = null;
}

function removeInventoryItem(productId) {
    inventory.value = inventory.value.filter(i => i.productId !== productId);
}

async function submitForm() {
    const payload = inventory.value.map(i => ({
        productId: i.productId,
        quantity: i.quantity
    }));

    try {
        await axios.post(
            `https://localhost:7149/api/stores/${props.id}/inventories`,
            payload
        );

        alert("Inventories saved successfully!");
    } catch (error) {
        console.error("Error saving inventories:", error);
    }
}
</script>
