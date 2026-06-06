<template>
  <div class=" p-8">
    <!-- About Section -->
    <section class="container mx-auto py-8 text-center">
      <h1 class="text-3xl font-bold text-gray-800 dark:text-white">About Us</h1>
      <p class="text-lg text-gray-600 dark:text-gray-200 mt-4">
        We are a dedicated team of professionals committed to making a difference in the world.
      </p>
    </section>

    <!-- Team Section -->
    <section class="bg-gray-100 dark:bg-gray-800 py-8">
      <div class="container mx-auto text-center">
        <h2 class="text-2xl font-semibold text-gray-800 dark:text-gray-200 mb-4">Our Team</h2>
        <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          <!-- Team Member Card -->
          <div class="bg-white dark:bg-gray-500 p-6 rounded-lg shadow-lg">
            <img src="/img/img.jpg" alt="Team Member 1" class="w-20 h-20 rounded-full mx-auto mb-4">
            <h3 class="text-lg font-semibold">John Doe</h3>
            <p class="text-gray-600 dark:text-gray-200">Co-Founder & CEO</p>
          </div>

          <!-- Team Member Card -->
          <div class="bg-white p-6 dark:bg-gray-500 rounded-lg shadow-lg">
            <img src="/img/img.jpg" alt="Team Member 2" class="w-20 h-20 rounded-full mx-auto mb-4">
            <h3 class="text-lg font-semibold">Jane Smith</h3>
            <p class="text-gray-600 dark:text-gray-200">Lead Developer</p>
          </div>

          <!-- Team Member Card -->
          <div class="bg-white p-6 dark:bg-gray-500 rounded-lg shadow-lg">
            <img src="/img/img.jpg" alt="Team Member 3" class="w-20 h-20 rounded-full mx-auto mb-4">
            <h3 class="text-lg font-semibold">Alice Johnson</h3>
            <p class="text-gray-600 dark:text-gray-200">Designer</p>
          </div>
        </div>
      </div>
    </section>

    <!-- Mission and Values Section -->
    <section class="py-8">
      <div class="container mx-auto">
        <h2 class="text-2xl font-semibold text-gray-800 dark:text-gray-200 mb-4">Our Mission and Values</h2>
        <p class="text-gray-600 dark:text-gray-300">
          At Our Company, we are driven by our mission to provide exceptional solutions to our customers while upholding the highest standards of integrity and innovation.
        </p>
        <p class="text-gray-600 dark:text-gray-400 mt-4">
          Our core values include customer focus, teamwork, excellence, and sustainability.
        </p>
      </div>
    </section>
  </div>
</template>


<script setup lang="ts">

</script>

<style  scoped>

</style>