async function fetchJSON(
  url: string,
  options = { method: "POST" },
): Promise<object> {
  try {
    const response = await fetch(url, options);
    if (!response.ok) {
      throw new Error("HTTP Error");
    }
    const responseJson = await response.json();
    return responseJson;
  } catch (error) {
    return Promise.reject(error);
  }
}
