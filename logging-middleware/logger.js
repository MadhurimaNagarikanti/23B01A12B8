const TOKEN = "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJNYXBDbGFpbXMiOnsiYXVkIjoiaHR0cDovLzIwLjI0NC41Ni4xNDQvZXZhbHVhdGlvbi1zZXJ2aWNlIiwiZW1haWwiOiJtYWRodXJpbWFuYWdhcmlrYW50aUBnbWFpbC5jb20iLCJleHAiOjE3ODIzNzk2MTgsImlhdCI6MTc4MjM3ODcxOCwiaXNzIjoiQWZmb3JkIE1lZGljYWwgVGVjaG5vbG9naWVzIFByaXZhdGUgTGltaXRlZCIsImp0aSI6IjlmNzVkYzUyLTJkNmQtNDhmNi04NzcyLTY2YWE0MzlmOWM4MCIsImxvY2FsZSI6ImVuLUlOIiwibmFtZSI6Im5hZ2FyaWthbnRpIG1hZGh1cmltYSIsInN1YiI6IjMxODJlZDBmLTE1YmMtNGRmMS1iNTJkLWY2OTY4NGQ0Yzg4NiJ9LCJlbWFpbCI6Im1hZGh1cmltYW5hZ2FyaWthbnRpQGdtYWlsLmNvbSIsIm5hbWUiOiJuYWdhcmlrYW50aSBtYWRodXJpbWEiLCJyb2xsTm8iOiIyM2IwMWExMmI4IiwiYWNjZXNzQ29kZSI6ImFoWGp2cCIsImNsaWVudElEIjoiMzE4MmVkMGYtMTViYy00ZGYxLWI1MmQtZjY5Njg0ZDRjODg2IiwiY2xpZW50U2VjcmV0IjoiUWVhTWJ2TWJhVU5ZYWRFRSJ9.8p8Q10AXYFMPbOgsB6rkWC-bRNYionHesCRgegD-ulc";

export async function Log(stack, level, packageName, message) {
  try {
    const response = await fetch(
      "http://4.224.186.213/evaluation-service/logs",
      {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          "Authorization": `Bearer ${TOKEN}`
        },
        body: JSON.stringify({
          stack,
          level,
          package: packageName,
          message
        })
      }
    );

    const data = await response.json();
    return data;
  } catch (error) {
    throw error;
  }
}