import { NextResponse } from "next/server"
import OpenAI from "openai"

export const runtime = "nodejs"

const client = new OpenAI({
  apiKey: process.env.OPENAI_API_KEY,
})

export async function POST(req: Request) {
  try {
    const { imageBase64 } = await req.json()

    if (!imageBase64) {
      return NextResponse.json({ error: "No image provided" }, { status: 400 })
    }

    const response = await client.responses.create({
      model: "gpt-4.1-mini",
      input: [
        {
          role: "user",
          content: [
            {
              type: "input_text",
              text: "Identify the plant in this image. Return: common name + scientific name + 3 care tips (water, light, soil).",
            },
            { type: "input_image", image_base64: imageBase64 },
          ],
        },
      ],
    })

    return NextResponse.json({ result: response.output_text || "No result" })
  } catch (err: any) {
    return NextResponse.json(
      { error: err?.message || "Failed" },
      { status: 500 }
    )
  }
}
