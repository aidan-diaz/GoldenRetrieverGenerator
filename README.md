# Replicate Retrievers

Generate golden-retriever-themed images using the Replicate API.

![Retriever Thumbnail](thumbnail/retriever.png)

## Overview

This repository contains:
- A sample image set in `golden_retrievers`
- A ready-to-run Node.js app in `my-replicate-app`
- A thumbnail asset in `thumbnail`
- An archive file, `data.zip`

The app calls the model `resilientcoders/retrievers` through Replicate and saves the generated image locally.

## Project Structure

- `golden_retrievers/` - reference images (JPG/PNG)
- `my-replicate-app/` - Node.js script and dependencies for generation
- `thumbnail/retriever.png` - repository thumbnail image
- `data.zip` - dataset/archive bundle

## Prerequisites

- Node.js 18+ (Node.js 20 recommended)
- A Replicate account and API token from [replicate.com/account](https://replicate.com/account)

## Quick Start

1. Install dependencies:

```bash
cd my-replicate-app
npm install
```

2. Create `my-replicate-app/.env`:

```env
REPLICATE_API_TOKEN=your_token_here
```

3. Run the generator:

```bash
npm start
```

4. Check the result in `my-replicate-app/output.png`.

## How It Works

The script in `my-replicate-app/index.js`:
- Initializes the Replicate client with `REPLICATE_API_TOKEN`
- Sends a prompt and generation settings to the model
- Downloads the first output image URL
- Writes the image to `output.png`

## Notes

- The current script writes the output to `output.png` even when requesting `webp` output from the model URL.
- Keep your token private and never commit `.env` files.