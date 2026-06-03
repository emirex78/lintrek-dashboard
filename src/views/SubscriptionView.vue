<template>
  <div class="flex min-h-screen bg-indigo-50">
    <Sidebar
      :isOpen="isOpen"
      :collapsed="collapsed"
      @collapse="collapsed = $event"
      @close="isOpen = false"
    />

    <div class="flex-1 px-6 flex flex-col overflow-y-auto">
      <main class="pt-12 px-6 flex-1">
        <section class="py-20 bg-gradient-to-b from-indigo-50 to-white text-center">
          <div class="max-w-6xl mx-auto px-4">
            <!-- Header -->
            <h2 class="text-4xl font-extrabold mb-4 text-slate-900">Choose Your Plan</h2>
            <p class="text-lg text-slate-600 mb-8">
              Flexible plans for individuals, startups, and teams. Upgrade anytime.
            </p>

            <!-- Toggle -->
            <div class="mb-12 flex justify-center items-center space-x-4">
              <span :class="!isYearly ? 'font-bold text-indigo-600' : 'text-gray-500'"
                >Monthly</span
              >
              <label class="relative inline-flex items-center cursor-pointer">
                <input type="checkbox" class="sr-only p    eer" v-model="isYearly" />
                <div
                  class="w-11 h-6 bg-gray-300 rounded-full peer peer-checked:bg-indigo-600 peer-focus:ring-4 peer-focus:ring-indigo-300 transition-all duration-300"
                ></div>
                <div
                  class="absolute left-1 top-1 bg-white w-4 h-4 rounded-full transition-transform peer-checked:translate-x-5"
                ></div>
              </label>
              <span :class="isYearly ? 'font-bold text-indigo-600' : 'text-gray-500'">Yearly</span>
            </div>

            <!-- Pricing Cards -->
           <div class="grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-3">
              <!-- Free -->
              <div class="bg-white shadow-lg rounded-2xl p-6 flex flex-col">
                <h3 class="text-2xl font-bold mb-2 text-slate-800">Free</h3>
                <p class="text-3xl font-extrabold mb-4 text-indigo-600">
                  $0 <span class="text-base font-normal">/month</span>
                </p>
                <ul class="text-left mb-6 space-y-2 text-slate-600">
                  <li>✅ Basic stats</li>
                  <li>✅ 5 links max</li>
                  <li>✅ Community support</li>
                </ul>
                <router-link
                  to="/register"
                  class="mt-auto inline-block bg-indigo-600 hover:bg-indigo-700 text-white font-semibold px-6 py-3 rounded-lg"
                >
                  Get Started Free
                </router-link>
              </div>

              <!-- Premium -->
              <div
                class="bg-indigo-600 text-white shadow-md rounded-2xl p-6 transform scale-105 flex flex-col"
              >
                <h3 class="text-2xl font-bold mb-2">Premium</h3>
                <p class="text-3xl font-extrabold mb-4">
                  {{ isYearly ? '$100' : '$10' }}
                  <span class="text-base font-normal">/{{ isYearly ? 'year' : 'month' }}</span>
                </p>
                <ul class="text-left mb-6 space-y-2">
                  <li>✅ Unlimited links</li>
                  <li>✅ Analytics & filters</li>
                  <li>✅ Email support</li>
                </ul>
                <router-link
                  to="/register"
                  class="mt-auto inline-block bg-white text-indigo-700 hover:bg-gray-100 font-semibold px-6 py-3 rounded-lg"
                >
                  Get Premium
                </router-link>
              </div>

              <!-- Pro -->
              <div class="bg-white shadow-lg rounded-2xl p-6 flex flex-col">
                <h3 class="text-2xl font-bold mb-2 text-slate-800">Pro</h3>
                <p class="text-3xl font-extrabold mb-4 text-indigo-600">
                  {{ isYearly ? '$300' : '$30' }}
                  <span class="text-base font-normal">/{{ isYearly ? 'year' : 'month' }}</span>
                </p>
                <ul class="text-left mb-6 space-y-2 text-slate-600">
                  <li>✅ Team collaboration</li>
                  <li>✅ Account manager</li>
                  <li>✅ API & integrations</li>
                </ul>
                <router-link
                  to="/register"
                  class="mt-auto inline-block bg-indigo-600 hover:bg-indigo-700 text-white font-semibold px-6 py-3 rounded-lg"
                >
                  Get Pro
                </router-link>
              </div>
            </div>

            <!-- Comparison Table -->
            <div class="mt-19 overflow-x-auto">
              <table class="w-full text-left border-collapse">
                <thead>
                  <tr class="bg-indigo-100 text-slate-700 text-sm">
                    <th class="py-3 px-4 text-left font-semibold">Features</th>
                    <th class="py-3 px-4 text-center font-semibold">Free</th>
                    <th class="py-3 px-4 text-center font-semibold">Premium</th>
                    <th class="py-3 px-4 text-center font-semibold">Pro</th>
                  </tr>
                </thead>
                <tbody class="text-slate-600 text-sm">
                  <tr class="border-b">
                    <td class="py-3 px-4">Links</td>
                    <td class="text-center">5</td>
                    <td class="text-center">Unlimited</td>
                    <td class="text-center">Unlimited</td>
                  </tr>
                  <tr class="border-b bg-gray-50">
                    <td class="py-3 px-4">Analytics</td>
                    <td class="text-center">Basic</td>
                    <td class="text-center">Advanced</td>
                    <td class="text-center">Advanced + API</td>
                  </tr>
                  <tr class="border-b">
                    <td class="py-3 px-4">Support</td>
                    <td class="text-center">Community</td>
                    <td class="text-center">Email</td>
                    <td class="text-center">Dedicated Manager</td>
                  </tr>
                  <tr class="border-b bg-gray-50">
                    <td class="py-3 px-4">Team Access</td>
                    <td class="text-center">❌</td>
                    <td class="text-center">❌</td>
                    <td class="text-center">✅</td>
                  </tr>
                </tbody>
              </table>
            </div>
          </div>
        </section>
      </main>
    </div>
  </div>
</template>

<script setup>
import { ref } from 'vue'
import Sidebar from '../components/Sidebar.vue'

const isYearly = ref(false)
const isOpen = ref(false)
const collapsed = ref(false)
</script>
