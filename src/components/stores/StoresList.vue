<template>
    <v-card elevation="0" class="pa-6 border rounded-xl">
        <v-card-title class="text-h5 mb-4">All Stores</v-card-title>

        <v-table class="border rounded-lg">
            <thead class="bg-grey-lighten-3">
                <tr>
                    <th class="text-left">Store Name</th>
                    <th class="text-left">Address</th>
                    <th class="text-left">Add Inventories</th>
                    <th class="text-left">Edit Inventory</th>
                </tr>
            </thead>

            <tbody>
                <tr v-for="store in stores" :key="store.id" class="hover-row">
                    <td>{{ store.name }}</td>
                    <td>{{ store.address }}</td>

                    <!-- Add Inventories -->
                    <td>
                        <v-btn size="small" variant="text" color="primary" @click="goAddInventories(store.id)">
                            <v-icon start size="18">mdi-plus-box</v-icon>
                            <router-link :to="`/stores/add-inventories/${store.id}`" class="link">
                                Add
                            </router-link>
                        </v-btn>
                    </td>

                    <!-- Edit Inventory -->
                    <td>
                        <v-btn size="small" variant="text" color="green" @click="goEditInventory(store.id)">
                            <v-icon start size="18">mdi-pencil</v-icon>
                            Edit

                        </v-btn>
                    </td>
                </tr>
            </tbody>
        </v-table>
    </v-card>
</template>

<script setup>
import { ref, onMounted } from "vue"
import axios from "axios"
import { useRouter } from "vue-router"

const stores = ref([])
const router = useRouter()

onMounted(async () => {
    try {
        const resp = await axios.get("https://localhost:7149/api/stores")
        stores.value = resp.data
    } catch (err) {
        console.error("Error loading stores:", err)
    }
})


</script>

<style scoped>
.border {
    border: 1px solid #ddd !important;
}

.hover-row:hover {
    background-color: #f6f6f6;
    cursor: pointer;
}
</style>
