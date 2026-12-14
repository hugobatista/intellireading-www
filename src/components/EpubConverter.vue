<template>
  <div class="converter-wrap" id="upload">
    <div class="converter-card">
      <div class="converter-head">
        <div>
          <p class="card-eyebrow">EPUB converter</p>
          <h2>Metaguide your book</h2>
        </div>
        <span class="badge">Free · Unlimited</span>
      </div>

      <form
        v-if="!result"
        class="converter-form"
        :class="{ 'is-processing': isProcessing }"
        novalidate
        @submit.prevent="handleSubmit"
        @dragenter.prevent="handleDragEnter"
        @dragover.prevent="handleDragOver"
        @dragleave.prevent="handleDragLeave"
        @drop.prevent="handleDrop"
      >
        <label
          class="dropzone"
          :class="{ dragover: isDragging }"
          for="file-input"
          ref="dropzone"
          role="button"
          tabindex="0"
          @keydown.enter.prevent="fileInput?.click()"
          @keydown.space.prevent="fileInput?.click()"
        >
          <span class="dropzone-icon" aria-hidden="true">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
              <path d="M12 16V4"></path>
              <path d="m7 9 5-5 5 5"></path>
              <path d="M20 16v2a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2v-2"></path>
            </svg>
          </span>
          <span class="dropzone-title">Drop your EPUB here</span>
          <span class="dropzone-sub">or <u>choose a file</u> from your device</span>
          <span class="dropzone-meta">EPUB or KEPUB · non-DRM</span>
        </label>
        <input
          class="sr-only"
          id="file-input"
          ref="fileInput"
          type="file"
          accept=".epub,.kepub"
          @change="handleFileChange"
        />

        <div v-if="selectedFile" class="file-chip">
          <span class="file-icon" aria-hidden="true">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
              <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"></path>
              <path d="M14 2v6h6"></path>
            </svg>
          </span>
          <span class="file-details">
            <span class="file-name">{{ selectedFile.name }}</span>
            <span class="file-size">{{ formatFileSize(selectedFile.size) }}</span>
          </span>
          <button type="button" class="remove-btn" aria-label="Remove selected file" @click="handleRemove">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true">
              <path d="M18 6 6 18M6 6l12 12"></path>
            </svg>
          </button>
        </div>

        <div
          v-if="!isProcessing && (workerStatus === 'loading' || workerReadyNotice)"
          class="engine-status"
          :class="{ ready: workerStatus === 'ready' }"
          role="status"
          aria-live="polite"
        >
          <span v-if="workerStatus === 'loading'" class="spinner" aria-hidden="true"></span>
          <svg v-else viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
            <path d="M20 6 9 17l-5-5"></path>
          </svg>
          <span>{{ workerStatus === 'loading' ? workerLoadingMessage : 'Offline processor ready ✓' }}</span>
        </div>

        <div v-if="errorMessage" class="form-error" role="alert">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
            <circle cx="12" cy="12" r="10"></circle>
            <path d="M12 8v4M12 16h.01"></path>
          </svg>
          <span>{{ errorMessage }}</span>
        </div>

        <button type="submit" class="btn btn-primary btn-block" :disabled="submitDisabled">
          <span class="btn-label">{{ isProcessing ? 'Processing…' : 'Process my book' }}</span>
        </button>

        <div v-if="isProcessing" class="processing" role="status" aria-live="polite">
          <span class="spinner" aria-hidden="true"></span>
          <span>
            <span class="processing-title">{{ processingTitle }}</span>
            <span class="processing-sub">{{ processingSub }}</span>
          </span>
        </div>

        <div v-if="serverFallbackEnabled && legacyMode" class="legacy-box">
          <p class="legacy-warning">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
              <path d="M10.3 3.9 1.8 18a2 2 0 0 0 1.7 3h17a2 2 0 0 0 1.7-3L13.7 3.9a2 2 0 0 0-3.4 0z"></path>
              <path d="M12 9v4M12 17h.01"></path>
            </svg>
            <span>
              {{ legacyMessage || 'Local processing is unavailable. Using server conversion instead.' }}
              For the best experience and offline support, use a modern browser that supports WebAssembly.
            </span>
          </p>
          <div class="turnstile-container" ref="turnstileContainer"></div>
        </div>
      </form>

      <div v-if="result" class="success-panel" role="status" aria-live="polite">
        <div class="success-top">
          <span class="success-icon" aria-hidden="true">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round">
              <path d="M20 6 9 17l-5-5"></path>
            </svg>
          </span>
          <div>
            <p class="success-title">Your metaguided EPUB is ready!</p>
            <p class="success-sub">{{ result.fileName }} · ready to download</p>
          </div>
        </div>
        <div class="success-actions">
          <button type="button" class="btn btn-primary" @click="downloadAgain">Download again</button>
          <button type="button" class="btn btn-secondary" @click="processAnother">Process another</button>
        </div>
        <div class="success-support">
          <div>
            <p class="success-support-title">Enjoying Intellireading?</p>
            <p class="success-support-sub">Help keep reading tools free for everyone.</p>
          </div>
          <a
            class="btn btn-support btn-support-sm"
            href="https://go.hugobatista.com/donate-intellireading"
            target="_blank"
            rel="noopener noreferrer"
          >
            Support our mission
          </a>
        </div>
      </div>

      <p class="privacy-note">
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
          <rect x="4" y="11" width="16" height="10" rx="2"></rect>
          <path d="M8 11V7a4 4 0 0 1 8 0v4"></path>
        </svg>
        <span v-if="legacyMode">
          Server processing is active: your file is sent only for conversion and then returned to you.
          <RouterLink to="/terms">Terms of Service</RouterLink>
        </span>
        <span v-else>
          Processed in your browser — your book never leaves your device.
          <RouterLink to="/terms">Terms of Service</RouterLink>
        </span>
      </p>
    </div>

    <ol class="steps-row" aria-label="How it works">
      <li><span class="step-num">1</span>Choose your EPUB</li>
      <li><span class="step-num">2</span>Process locally</li>
      <li><span class="step-num">3</span>Download &amp; read</li>
    </ol>
  </div>
</template>

<script setup>
import { RouterLink } from 'vue-router'
import { useEpubConverter } from '../composables/useEpubConverter'

const {
  fileInput,
  dropzone,
  turnstileContainer,
  selectedFile,
  isDragging,
  isProcessing,
  processingTitle,
  processingSub,
  errorMessage,
  result,
  legacyMode,
  legacyMessage,
  serverFallbackEnabled,
  workerStatus,
  workerLoadingMessage,
  workerReadyNotice,
  submitDisabled,
  handleFileChange,
  handleSubmit,
  handleRemove,
  handleDragEnter,
  handleDragOver,
  handleDragLeave,
  handleDrop,
  processAnother,
  downloadAgain,
  formatFileSize,
} = useEpubConverter()
</script>
