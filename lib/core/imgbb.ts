export async function uploadImageToImgbb(image: File) {
  const formData = new FormData()
  formData.append("image", image)

  const apiKey = process.env.NEXT_PUBLIC_API_IMGBB_URL

  const response = await fetch(
    `https://api.imgbb.com/1/upload?key=${apiKey}`,
    { method: "POST", body: formData }
  )

  const result = await response.json()

  if (!result.success) {
    throw new Error("Image upload failed!")
  }

  return result.data.url as string
}