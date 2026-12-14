
export const addChatTokenUsage = async(chat , usage)=> {

  chat.usage.promptTokens = chat.usage.promptTokens + usage.promptToken
  chat.usage.completionTokens = chat.usage.completionTokens + usage.completionTokens
  chat.usage.totalTokens = chat.usage.totalTokens + usage.totalTokens

  await chat.save()

}