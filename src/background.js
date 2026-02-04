chrome.runtime.onMessage.addListener((message, sender, sendResponse) => {
  if (message.action === 'openPopup') {
    chrome.action.openPopup()
  }

  // Handle API requests from content script via fetch to bypass CORS
  if (message.action === 'generateResponse') {
    handleGenerateResponseViaFetch(message, sendResponse)
    return true
  }
})

async function handleGenerateResponseViaFetch(message, sendResponse) {
  try {
    const { model, apiKey, systemPrompt, messages, prompt, extractedCode } = message

    // Prepare the request based on model type
    let apiUrl
    let headers
    let body

    if (model === 'gemini_1.5_pro') {
      // Google Gemini API
      apiUrl = `https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash:generateContent?key=${apiKey}`
      headers = {
        'Content-Type': 'application/json',
      }

      // Format messages for Gemini
      const formattedMessages = [
        { role: 'user', parts: [{ text: systemPrompt }] },
        ...messages.map((msg) => ({
          role: msg.role === 'user' ? 'user' : 'model',
          parts: [{ text: msg.content }],
        })),
        { role: 'user', parts: [{ text: prompt }] },
      ]

      body = JSON.stringify({
        contents: formattedMessages,
        generationConfig: {
          temperature: 1,
          topK: 40,
          topP: 0.95,
          maxOutputTokens: 8192,
        },
      })
    } else if (model === 'openai_3.5_turbo' || model === 'openai_4o') {
      // OpenAI API
      const modelMap = {
        openai_3_5_turbo: 'gpt-3.5-turbo',
        openai_4o: 'gpt-4o',
      }

      apiUrl = 'https://api.openai.com/v1/chat/completions'
      headers = {
        'Content-Type': 'application/json',
        Authorization: `Bearer ${apiKey}`,
      }

      body = JSON.stringify({
        model: modelMap[model] || 'gpt-3.5-turbo',
        messages: [
          { role: 'system', content: systemPrompt },
          ...messages,
          { role: 'user', content: prompt },
        ],
        temperature: 0.7,
      })
    }

    const response = await fetch(apiUrl, {
      method: 'POST',
      headers,
      body,
    })

    if (!response.ok) {
      const error = await response.json()
      throw new Error(error.error?.message || `API Error: ${response.status}`)
    }

    const data = await response.json()

    // Extract response based on API type
    let responseText = ''
    if (model === 'gemini_1.5_pro') {
      responseText =
        data.candidates?.[0]?.content?.parts?.[0]?.text || 'No response'
    } else {
      responseText = data.choices?.[0]?.message?.content || 'No response'
    }

    sendResponse({
      success: true,
      data: {
        error: null,
        success: responseText,
      },
    })
  } catch (error) {
    sendResponse({
      success: false,
      error: {
        message: error.message || 'Unknown error occurred',
        status: error.status || 500,
      },
    })
  }
}
