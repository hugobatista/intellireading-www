import { computed, nextTick, onBeforeUnmount, onMounted, ref } from 'vue'

const TURNSTILE_SITE_KEY = '0x4AAAAAAAEJQqP9fb7z_uOf'
const TURNSTILE_SCRIPT_URL = 'https://challenges.cloudflare.com/turnstile/v0/api.js?render=explicit'

function getSafariVersion() {
  if (typeof navigator === 'undefined') return null
  const isSafari = /^((?!chrome|android).)*safari/i.test(navigator.userAgent)
  if (!isSafari) return null
  const match = navigator.userAgent.match(/Version\/([\d.]+)/)
  return match ? Number.parseInt(match[1], 10) : null
}

function isLocalProcessingSupported() {
  if (typeof Worker === 'undefined' || typeof WebAssembly === 'undefined') {
    return false
  }
  const safariVersion = getSafariVersion()
  if (safariVersion && safariVersion < 16) {
    console.warn(
      `Intellireading: Safari ${safariVersion} has known WebAssembly issues. Local processing requires Safari 16+.`,
    )
    return false
  }
  return true
}

function formatFileSize(bytes) {
  if (!bytes) return '0 Bytes'
  const k = 1024
  const sizes = ['Bytes', 'KB', 'MB', 'GB']
  const i = Math.min(Math.floor(Math.log(bytes) / Math.log(k)), sizes.length - 1)
  return `${Number.parseFloat((bytes / k ** i).toFixed(1))} ${sizes[i]}`
}

function metaguidedFileName(name) {
  if (/\.epub$/i.test(name)) return name.replace(/\.epub$/i, '_metaguided.epub')
  if (/\.kepub$/i.test(name)) return name.replace(/\.kepub$/i, '_metaguided.kepub')
  return `${name}_metaguided`
}

export function useEpubConverter() {
  const metaguideEpubUrl = import.meta.env.VITE_METAGUIDE_EPUB_URL
  const pyodideCdnUrl = import.meta.env.VITE_PYODIDE_CDN_URL
  const serverFallbackEnabled =
    import.meta.env.VITE_SERVER_FALLBACK_ENABLED === 'true' && Boolean(metaguideEpubUrl)

  const fileInput = ref(null)
  const dropzone = ref(null)
  const turnstileContainer = ref(null)

  const selectedFile = ref(null)
  const isDragging = ref(false)
  const isProcessing = ref(false)
  const processingTitle = ref('Preparing the local processor…')
  const processingSub = ref('First time only — this may take a moment.')
  const errorMessage = ref('')
  const result = ref(null)
  const legacyMode = ref(false)
  const legacyMessage = ref('')
  const workerStatus = ref('uninitialized')
  const workerLoadingMessage = ref('')
  const workerReadyNotice = ref(false)
  const turnstileToken = ref('')

  const submitDisabled = computed(() => !selectedFile.value || isProcessing.value)

  let worker = null
  let readyNoticeTimer = null
  let workerInitPromise = null
  let workerInitResolve = null
  let workerInitReject = null
  let processingResolve = null
  let processingReject = null
  let turnstileScriptPromise = null
  let turnstileWidgetId = null
  let turnstileRendered = false

  function setError(message) {
    errorMessage.value = message || ''
  }

  function clearError() {
    errorMessage.value = ''
  }

  function resetTurnstile() {
    turnstileToken.value = ''
    if (typeof window !== 'undefined' && window.turnstile && turnstileWidgetId !== null) {
      try {
        window.turnstile.reset(turnstileWidgetId)
      } catch (error) {
        // Ignore widget reset errors.
      }
    }
  }

  function clearReadyNotice() {
    if (readyNoticeTimer) {
      clearTimeout(readyNoticeTimer)
      readyNoticeTimer = null
    }
    workerReadyNotice.value = false
  }

  function showReadyNotice() {
    clearReadyNotice()
    workerReadyNotice.value = true
    readyNoticeTimer = setTimeout(() => {
      workerReadyNotice.value = false
      readyNoticeTimer = null
    }, 2000)
  }

  function onWorkerMessage(event) {
    const msg = event.data

    if (msg.type === 'status') {
      if (msg.status === 'ready') {
        workerStatus.value = 'ready'
        workerLoadingMessage.value = ''
        showReadyNotice()
        const resolve = workerInitResolve
        workerInitResolve = null
        workerInitReject = null
        workerInitPromise = null
        resolve?.()
        if (msg.cliVersion && typeof document !== 'undefined') {
          document.dispatchEvent(
            new CustomEvent('IntellireadingCliVersion', { detail: { version: msg.cliVersion } }),
          )
        }
      } else if (msg.status === 'processing') {
        workerLoadingMessage.value = ''
        if (isProcessing.value) {
          processingTitle.value = 'Applying visual guides…'
          processingSub.value = msg.message || 'Processing EPUB locally…'
        }
      } else if (msg.status === 'loading') {
        const message = msg.message || 'Loading offline processor…'
        workerLoadingMessage.value = message
        if (isProcessing.value) {
          processingSub.value = message
        }
      }
      return
    }

    if (msg.type === 'result') {
      workerStatus.value = 'ready'
      const resolve = processingResolve
      processingResolve = null
      processingReject = null
      resolve?.(msg)
      return
    }

    if (msg.type === 'error') {
      const message = msg.message || 'Unknown error'
      if (processingReject) {
        const reject = processingReject
        processingResolve = null
        processingReject = null
        reject(new Error(message))
      } else {
        const reject = workerInitReject
        workerStatus.value = 'error'
        workerLoadingMessage.value = ''
        clearReadyNotice()
        if (worker) {
          worker.terminate()
          worker = null
        }
        workerInitPromise = null
        workerInitResolve = null
        workerInitReject = null
        reject?.(new Error(message))
      }
    }
  }

  function onWorkerError(event) {
    console.error('Intellireading: Worker error', event)
    const message = 'The local processor encountered an error.'
    if (processingReject) {
      const reject = processingReject
      processingResolve = null
      processingReject = null
      reject(new Error(message))
      return
    }
    const reject = workerInitReject
    workerStatus.value = 'error'
    workerLoadingMessage.value = ''
    clearReadyNotice()
    if (worker) {
      worker.terminate()
      worker = null
    }
    workerInitPromise = null
    workerInitResolve = null
    workerInitReject = null
    reject?.(new Error(message))
  }

  function ensureWorker() {
    if (workerStatus.value === 'ready') return Promise.resolve()
    if (workerStatus.value === 'unsupported') {
      return Promise.reject(
        new Error('Local processing is not supported in this browser. Please update to a modern browser.'),
      )
    }
    if (workerStatus.value === 'loading' && workerInitPromise) {
      return workerInitPromise
    }
    if (!isLocalProcessingSupported()) {
      workerStatus.value = 'unsupported'
      return Promise.reject(
        new Error('Local processing is not supported in this browser. Please update to a modern browser.'),
      )
    }

    if (worker) {
      worker.terminate()
      worker = null
    }

    workerStatus.value = 'loading'
    workerLoadingMessage.value = 'Loading offline processor…'
    clearReadyNotice()
    const initPromise = new Promise((resolve, reject) => {
      workerInitResolve = resolve
      workerInitReject = reject
    })
    workerInitPromise = initPromise

    try {
      worker = new Worker(new URL('../workers/pyodide-worker.js', import.meta.url))
      worker.addEventListener('message', onWorkerMessage)
      worker.addEventListener('error', onWorkerError)
      const cdnUrl = pyodideCdnUrl || 'https://cdn.jsdelivr.net/pyodide/v0.29.4/full/pyodide.js'
      worker.postMessage({ type: 'init', pyodideCdnUrl: cdnUrl })
    } catch (error) {
      workerStatus.value = 'error'
      workerLoadingMessage.value = ''
      workerInitPromise = null
      workerInitResolve = null
      workerInitReject = null
      if (worker) {
        worker.terminate()
        worker = null
      }
      return Promise.reject(error)
    }

    return initPromise
  }

  function loadTurnstileScript() {
    if (typeof window === 'undefined') {
      return Promise.reject(new Error('Security verification is unavailable.'))
    }
    if (window.turnstile) return Promise.resolve()
    if (turnstileScriptPromise) return turnstileScriptPromise

    turnstileScriptPromise = new Promise((resolve, reject) => {
      const existing = document.querySelector('script[data-intellireading-turnstile]')
      if (existing) {
        existing.addEventListener('load', () => resolve(), { once: true })
        existing.addEventListener('error', () => reject(new Error('Failed to load security verification')), {
          once: true,
        })
        return
      }

      const script = document.createElement('script')
      script.src = TURNSTILE_SCRIPT_URL
      script.async = true
      script.defer = true
      script.dataset.intellireadingTurnstile = 'true'
      script.addEventListener('load', () => resolve(), { once: true })
      script.addEventListener(
        'error',
        () => {
          turnstileScriptPromise = null
          script.remove()
          reject(new Error('Failed to load security verification'))
        },
        { once: true },
      )
      document.head.appendChild(script)
    })

    return turnstileScriptPromise
  }

  function renderTurnstileWidget() {
    if (
      !serverFallbackEnabled ||
      turnstileRendered ||
      typeof window === 'undefined' ||
      !window.turnstile ||
      !turnstileContainer.value
    ) {
      return
    }

    try {
      turnstileWidgetId = window.turnstile.render(turnstileContainer.value, {
        sitekey: TURNSTILE_SITE_KEY,
        callback: (token) => {
          turnstileToken.value = token
          clearError()
        },
        'expired-callback': () => {
          turnstileToken.value = ''
        },
        'error-callback': () => {
          turnstileToken.value = ''
        },
      })
      turnstileRendered = true
    } catch (error) {
      console.warn('Intellireading: Turnstile render failed', error)
    }
  }

  async function activateLegacyMode(message) {
    if (message) legacyMessage.value = message
    legacyMode.value = true
    await nextTick()
    if (!serverFallbackEnabled) return
    try {
      await loadTurnstileScript()
      await nextTick()
      renderTurnstileWidget()
    } catch (error) {
      console.warn('Intellireading: Turnstile failed to load', error)
      setError('Security verification could not be loaded. Please refresh and try again.')
    }
  }

  function selectFile(file) {
    clearError()

    if (!file) {
      selectedFile.value = null
      return
    }

    if (!/\.(epub|kepub)$/i.test(file.name)) {
      selectedFile.value = null
      if (fileInput.value) fileInput.value.value = ''
      setError('Please choose an EPUB or KEPUB file.')
      return
    }

    if (file.size === 0) {
      selectedFile.value = null
      if (fileInput.value) fileInput.value.value = ''
      setError('This file is empty. Please choose another EPUB.')
      return
    }

    selectedFile.value = file
    result.value = null

    if (legacyMode.value) return

    if (!isLocalProcessingSupported()) {
      workerStatus.value = 'unsupported'
      if (serverFallbackEnabled) {
        activateLegacyMode('Local processing is not supported in this browser. Using server conversion instead.')
      } else {
        setError('Local processing is not supported in this browser. Please update to a modern browser.')
      }
      return
    }

    ensureWorker().catch((error) => {
      if (serverFallbackEnabled) {
        activateLegacyMode('Local processing is unavailable. Using server conversion instead.')
      } else {
        setError(error.message || 'The local processor could not be loaded.')
      }
    })
  }

  function handleFileChange(event) {
    const file = event.target.files?.[0] || null
    selectFile(file)
  }

  function removeFile() {
    clearError()
    selectedFile.value = null
    if (fileInput.value) fileInput.value.value = ''
    dropzone.value?.focus()
  }

  function handleDragEnter() {
    isDragging.value = true
  }

  function handleDragOver() {
    isDragging.value = true
  }

  function handleDragLeave(event) {
    if (event?.currentTarget && event.relatedTarget && event.currentTarget.contains(event.relatedTarget)) {
      return
    }
    isDragging.value = false
  }

  function handleDrop(event) {
    isDragging.value = false
    const files = event.dataTransfer?.files
    if (files && files.length) {
      selectFile(files[0])
    }
  }

  function processWithWorker(file) {
    return new Promise((resolve, reject) => {
      if (!worker) {
        reject(new Error('The local processor is not ready.'))
        return
      }

      processingResolve = resolve
      processingReject = reject

      const reader = new FileReader()
      reader.onload = (event) => {
        try {
          worker.postMessage(
            { type: 'process', fileBytes: event.target.result, fileName: file.name },
            [event.target.result],
          )
        } catch (error) {
          processingResolve = null
          processingReject = null
          reject(error)
        }
      }
      reader.onerror = () => {
        processingResolve = null
        processingReject = null
        reject(new Error('Failed to read the selected file.'))
      }
      reader.readAsArrayBuffer(file)
    }).then((msg) => ({
      blob: new Blob([msg.fileBytes], { type: 'application/epub+zip' }),
      fileName: metaguidedFileName(msg.fileName || file.name),
    }))
  }

  function downloadBlob(blob, fileName) {
    const url = window.URL.createObjectURL(blob)
    const anchor = document.createElement('a')
    anchor.href = url
    anchor.download = fileName
    document.body.appendChild(anchor)
    anchor.click()
    window.URL.revokeObjectURL(url)
    document.body.removeChild(anchor)
  }

  function completeProcessing(processed) {
    result.value = processed
    isProcessing.value = false
    selectedFile.value = null
    if (fileInput.value) fileInput.value.value = ''
    if (legacyMode.value) resetTurnstile()
    downloadBlob(processed.blob, processed.fileName)
  }

  async function submitToServer(file) {
    if (!serverFallbackEnabled) {
      throw new Error('Server processing is not available.')
    }
    if (!metaguideEpubUrl) {
      throw new Error('Server endpoint is not configured. Please try again later.')
    }

    await activateLegacyMode()
    if (!turnstileToken.value) {
      throw new Error('Please complete the security verification.')
    }

    processingTitle.value = 'Converting on the server…'
    processingSub.value = 'Uploading your book for server-side processing.'

    const formData = new FormData()
    formData.append('file', file)
    formData.append('cf-turnstile-response', turnstileToken.value)

    const response = await fetch(metaguideEpubUrl, {
      method: 'POST',
      body: formData,
    })

    if (!response.ok) {
      const text = await response.text().catch(() => '')
      throw new Error(text || 'Upload failed')
    }

    const blob = await response.blob()
    completeProcessing({ blob, fileName: metaguidedFileName(file.name) })
  }

  async function submit() {
    const file = selectedFile.value
    if (!file || isProcessing.value) return

    clearError()
    isProcessing.value = true
    processingTitle.value = 'Preparing the local processor…'
    processingSub.value = workerLoadingMessage.value || 'First time only — this may take a moment.'

    if (legacyMode.value) {
      try {
        await submitToServer(file)
      } catch (error) {
        isProcessing.value = false
        setError(error.message || 'There was an error processing your file.')
      }
      return
    }

    try {
      await ensureWorker()
      processingTitle.value = 'Applying visual guides…'
      processingSub.value = 'Bolding word anchors and rebuilding your EPUB.'
      const processed = await processWithWorker(file)
      completeProcessing(processed)
    } catch (error) {
      console.warn('Intellireading: Local processing failed.', error)
      isProcessing.value = false
      if (serverFallbackEnabled) {
        await activateLegacyMode('Local processing is unavailable. Using server conversion instead.')
        setError('Please complete the security verification, then press Process my book again.')
      } else {
        setError(error.message || 'There was an error processing your file.')
      }
    }
  }

  function processAnother() {
    result.value = null
    selectedFile.value = null
    isProcessing.value = false
    clearError()
    processingTitle.value = 'Preparing the local processor…'
    processingSub.value = 'First time only — this may take a moment.'
    if (fileInput.value) fileInput.value.value = ''
    if (legacyMode.value) resetTurnstile()
    nextTick(() => dropzone.value?.focus())
  }

  function downloadAgain() {
    if (result.value) {
      downloadBlob(result.value.blob, result.value.fileName)
    }
  }

  function registerServiceWorker() {
    if (!('serviceWorker' in navigator)) return
    const safariVersion = getSafariVersion()
    if (safariVersion && safariVersion < 16) return
    navigator.serviceWorker.register('/sw.js').catch((error) => {
      console.log('Intellireading: SW registration skipped', error)
    })
  }

  onMounted(() => {
    registerServiceWorker()
    if (!isLocalProcessingSupported()) {
      workerStatus.value = 'unsupported'
      if (serverFallbackEnabled) {
        activateLegacyMode('Local processing is not supported in this browser. Using server conversion instead.')
      }
    }
  })

  onBeforeUnmount(() => {
    clearReadyNotice()
    if (worker) {
      worker.terminate()
      worker = null
    }
    if (typeof window !== 'undefined' && window.turnstile && turnstileWidgetId !== null) {
      try {
        window.turnstile.remove(turnstileWidgetId)
      } catch (error) {
        // Ignore widget cleanup errors.
      }
    }
  })

  return {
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
    handleSubmit: submit,
    handleRemove: removeFile,
    handleDragEnter,
    handleDragOver,
    handleDragLeave,
    handleDrop,
    processAnother,
    downloadAgain,
    formatFileSize,
  }
}
