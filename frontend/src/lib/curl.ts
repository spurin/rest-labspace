export const API_BASE: string =
  (import.meta.env.VITE_API_BASE as string | undefined) ?? "http://localhost:8000";

export interface CurlSpec {
  method: "GET" | "PUT" | "PATCH" | "POST" | "DELETE";
  path: string;
  body?: unknown;
}

export function buildCurl({ method, path, body }: CurlSpec): string {
  const url = `${API_BASE}${path}`;
  if (body === undefined) {
    if (method === "GET") return `curl ${url}`;
    return `curl -X ${method} ${url}`;
  }
  const json = JSON.stringify(body);
  return `curl -X ${method} ${url} \\\n  -H 'Content-Type: application/json' \\\n  -d '${json}'`;
}
