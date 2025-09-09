<template>
  <UModal v-model="showGuide">
    <UCard>
      <template #header>
        <div class="flex items-center justify-between">
          <h3 class="text-lg font-semibold">Install Frank's Livery App</h3>
          <UButton
            @click="closeGuide"
            variant="ghost"
            size="sm"
            icon="i-lucide-x"
          />
        </div>
      </template>

      <div class="space-y-4">
        <p class="text-gray-600">
          Add Frank's Livery to your home screen for quick access and a better experience.
        </p>

        <div class="space-y-3">
          <div class="flex items-start space-x-3">
            <div class="flex-shrink-0 w-6 h-6 bg-primary-100 rounded-full flex items-center justify-center text-primary-600 text-sm font-semibold">
              1
            </div>
            <div>
              <p class="font-medium">Tap the Share button</p>
              <p class="text-sm text-gray-600">
                Look for the <UIcon name="i-lucide-share" class="inline w-4 h-4" /> share icon in Safari's toolbar
              </p>
            </div>
          </div>

          <div class="flex items-start space-x-3">
            <div class="flex-shrink-0 w-6 h-6 bg-primary-100 rounded-full flex items-center justify-center text-primary-600 text-sm font-semibold">
              2
            </div>
            <div>
              <p class="font-medium">Select "Add to Home Screen"</p>
              <p class="text-sm text-gray-600">
                Scroll down and tap <UIcon name="i-lucide-plus-square" class="inline w-4 h-4" /> "Add to Home Screen"
              </p>
            </div>
          </div>

          <div class="flex items-start space-x-3">
            <div class="flex-shrink-0 w-6 h-6 bg-primary-100 rounded-full flex items-center justify-center text-primary-600 text-sm font-semibold">
              3
            </div>
            <div>
              <p class="font-medium">Tap "Add"</p>
              <p class="text-sm text-gray-600">
                Confirm by tapping "Add" in the top right corner
              </p>
            </div>
          </div>
        </div>

        <div class="bg-blue-50 rounded-lg p-4">
          <div class="flex items-center space-x-2 text-blue-800">
            <UIcon name="i-lucide-info" class="w-5 h-5" />
            <p class="font-medium">Benefits of installing:</p>
          </div>
          <ul class="mt-2 text-sm text-blue-700 space-y-1">
            <li>• Faster loading times</li>
            <li>• Works offline</li>
            <li>• Full-screen experience</li>
            <li>• Quick access from home screen</li>
          </ul>
        </div>
      </div>

      <template #footer>
        <div class="flex justify-between">
          <UButton
            @click="dontShowAgain"
            variant="ghost"
            size="sm"
          >
            Don't show again
          </UButton>
          <UButton
            @click="closeGuide"
            color="primary"
            size="sm"
          >
            Got it
          </UButton>
        </div>
      </template>
    </UCard>
  </UModal>
</template>

<script setup lang="ts">
interface Props {
  modelValue: boolean
}

interface Emits {
  (e: 'update:modelValue', value: boolean): void
}

const props = defineProps<Props>()
const emit = defineEmits<Emits>()

const showGuide = computed({
  get: () => props.modelValue,
  set: (value) => emit('update:modelValue', value)
})

const closeGuide = () => {
  showGuide.value = false
}

const dontShowAgain = () => {
  if (process.client) {
    localStorage.setItem('ios-install-guide-dismissed', 'true')
  }
  closeGuide()
}
</script>