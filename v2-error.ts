import { isRetryableError } from "./error-classifier"

function isProviderQuota(error: unknown): boolean {
	if (!error || typeof error !== "object") return false
	const record = error as Record<string, unknown>
	if (record.type === "provider.quota") return true
	if (record.error && typeof record.error === "object" && (record.error as Record<string, unknown>).type === "provider.quota") return true
	if (record.data && typeof record.data === "object") {
		const data = record.data as Record<string, unknown>
		return Boolean(data.error && typeof data.error === "object" && (data.error as Record<string, unknown>).type === "provider.quota")
	}
	return false
}

export function isV2RetryableError(error: unknown, retryOnErrors: number[], userPatterns?: string[]): boolean {
	return isProviderQuota(error) || isRetryableError(error, retryOnErrors, userPatterns)
}
