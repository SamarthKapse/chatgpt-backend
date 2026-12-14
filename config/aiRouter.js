// we set up the AI client configuration, so the foundation is done and you can start connecting it to your app from here.

import OpenAI from 'openai'

if(!process.env.AIROUTER_API_KEY) {
  throw new Error("AIROUTER_API_KEY is Missing !!")
}

const aiRouter = new OpenAI({
  apiKey : process.env.AIROUTER_API_KEY,
  baseURL: "https://api.airouter.in/v1"
})

export default aiRouter

/*

==> ye openai package ke andar likha hai, tumhari file mein nahi

class OpenAI {
  constructor(options) {
    this.apiKey = options.apiKey;
    this.baseURL = options.baseURL;
    this.timeout = 600000;          // default value
    // ... aur setup (chat, files, embeddings waghera)
  }
}

*/