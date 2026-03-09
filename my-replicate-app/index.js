import Replicate from 'replicate'
import dotenv from 'dotenv'
import { writeFile } from "node:fs/promises";
dotenv.config()

const replicate = new Replicate({
  auth: process.env.REPLICATE_API_TOKEN,
  userAgent: 'https://www.npmjs.com/package/create-replicate'
})

const model = "resilientcoders/retrievers:cae309c5213c20967644f5063e9a3bccf79fc26e0d63cd6b4eecf8c35f1b05eb"

const input = {
  prompt: 'photo of two dogs playing chess',
  go_fast: true,
  num_outputs: 1,
  aspect_ratio: '1:1',
  output_format: 'webp',
  output_quality: 80,
}

console.log('Using model: %s', model)
console.log('With input: %O', input)

console.log('Running...')
const output = await replicate.run(model, { input })
console.log('Done!', output)
 
const imageUrl = output[0]

// Fetch the image data
const response = await fetch(imageUrl)
const arrayBuffer = await response.arrayBuffer()
const buffer = Buffer.from(arrayBuffer)

// Save to file as PNG
await writeFile('./output.png', buffer)
console.log('Image saved as output.png')