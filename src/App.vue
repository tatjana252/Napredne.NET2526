<template>
  <v-app>

    <!-- Top Navigation -->
    <v-app-bar flat color="white" class="px-6">
      <v-row no-gutters class="align-center" style="width: 100%;">
        <v-col cols="auto">
          <router-link to="/" class="text-h6 font-weight-bold text-decoration-none text-black">
            MyApp
          </router-link>
        </v-col>

        <v-spacer></v-spacer>

        <!-- Home -->
        <v-btn variant="text" to="/" class="mx-2">Home</v-btn>

        <!-- Products Dropdown -->
        <v-menu>
          <template #activator="{ props }">
            <v-btn variant="text" v-bind="props" class="mx-2">
              Products
              <v-icon size="18" class="ml-1">mdi-menu-down</v-icon>
            </v-btn>
          </template>

          <v-list>
            <v-list-item to="/products">
              <v-list-item-title>Product List</v-list-item-title>
            </v-list-item>
            <v-list-item to="/add-product">
              <v-list-item-title>Add Product</v-list-item-title>
            </v-list-item>
            <v-list-item to="/categories">
              <v-list-item-title>Categories</v-list-item-title>
            </v-list-item>
          </v-list>
        </v-menu>
        <!-- Stores Dropdown -->
        <v-menu>
          <template #activator="{ props }">
            <v-btn variant="text" v-bind="props" class="mx-2">
              Stores
              <v-icon size="18" class="ml-1">mdi-menu-down</v-icon>
            </v-btn>
          </template>

          <v-list>
            <v-list-item to="/stores/create">
              <v-list-item-title>Create Store</v-list-item-title>
            </v-list-item>

            <v-list-item to="/stores/add-inventories">
              <v-list-item-title>Add Inventories</v-list-item-title>
            </v-list-item>

            <v-list-item to="/stores">
              <v-list-item-title>All Stores</v-list-item-title>
            </v-list-item>

            <v-list-item to="/stores/edit-inventory">
              <v-list-item-title>Edit Store Inventory</v-list-item-title>
            </v-list-item>
          </v-list>
        </v-menu>

        <!-- About -->
        <v-btn variant="text" to="/about" class="mx-2">About</v-btn>
      </v-row>
    </v-app-bar>

    <!-- Main Content -->
    <v-main class="bg-grey-lighten-4">
      <v-container class="py-10" fluid>
        <v-row justify="center">
          <v-col cols="12" md="8" lg="6">
            <v-card rounded="xl" elevation="0" class="pa-8 border">
              <router-view />
            </v-card>
          </v-col>
        </v-row>
      </v-container>
    </v-main>

  </v-app>
</template>

<style>
.border {
  border: 1px solid #ddd !important;
  border-radius: 16px;
}
</style>
