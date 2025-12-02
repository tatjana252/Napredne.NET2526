<template>
    <v-card elevation="0" class="pa-6 border rounded-xl">
        <v-card-title class="text-h5 mb-4">Create Store + Add Inventory</v-card-title>

        <v-form @submit.prevent="saveStore">

            <!-- STORE INFO -->
            <v-text-field v-model="store.name" label="Store Name" variant="outlined" density="comfortable" class="mb-4"
                required />

            <v-text-field v-model="store.address" label="Store Address" variant="outlined" density="comfortable"
                class="mb-6" />

            <v-divider class="my-6"></v-divider>

            <!-- SAVE -->
            <v-btn color="green" type="submit" class="mt-6" size="large" block>
                Save Store
            </v-btn>
        </v-form>
    </v-card>
</template>

<script setup>
import { ref } from "vue"
import axios from "axios"

const store = ref({
    name: "",
    address: ""
})


async function saveStore() {
    const payload = {
        name: store.value.name,
        address: store.value.address,
    }

    await axios.post("https://localhost:7149/api/stores/", payload)

    alert("Store created successfully!")
}
</script>

<style scoped>
.border {
    border: 1px solid #ddd !important;
}
</style>
