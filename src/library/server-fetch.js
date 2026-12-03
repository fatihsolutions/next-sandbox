import { headers } from "next/headers";

const API_BASE_URL = "http://localhost:4000/api/v1";

export default async function serverFetch({
    endpoint,
    method = "GET",
    body = undefined,
    authorization = undefined
}) {


    console.log("API URL:", baseUrl + endpoint);
    const endpointToFetch = endpoint.startsWith("http") ? endpoint : API_BASE_URL + endpoint;

    const response = await fetch(endpointToFetch, {
        method,
        ...(method === "POST" && {
            headers: {
                "content-type": "application/json",
                authorization
            },
            body: body
        })
    });

    if (!response.ok)
        throw new Error("API_RESPONSE_NOT_OK")


    const contentType = response.headers.get("content-type");
    if (contentType && contentType.includes("application/json"))
        return await response.json();

    return true;

}

