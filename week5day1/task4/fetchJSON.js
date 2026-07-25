"use strict";
async function fetchJSON(url, options = { method: "POST" }) {
    try {
        const response = await fetch(url, options);
        if (!response.ok) {
            throw new Error("HTTP Error");
        }
        const responseJson = await response.json();
        return responseJson;
    }
    catch (error) {
        return Promise.reject(error);
    }
}
