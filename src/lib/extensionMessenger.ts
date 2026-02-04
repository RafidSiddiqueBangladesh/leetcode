/**
 * Sends a message to the background service worker to generate an AI response.
 * This bypasses CORS restrictions by routing through the extension context.
 */
export const generateResponseViaBackground = async (payload: {
  model: string
  apiKey: string
  prompt: string
  systemPrompt: string
  messages: any[]
  extractedCode?: string
}): Promise<{
  error: any | null
  success: any | null
}> => {
  return new Promise((resolve, reject) => {
    chrome.runtime.sendMessage(
      {
        action: 'generateResponse',
        ...payload,
      },
      (response) => {
        if (chrome.runtime.lastError) {
          resolve({
            error: new Error(chrome.runtime.lastError.message),
            success: null,
          })
          return
        }

        if (response?.success) {
          resolve({
            error: null,
            success: response.data.success,
          })
        } else {
          resolve({
            error: response?.error || new Error('Unknown error'),
            success: null,
          })
        }
      }
    )
  })
}
