// The base path variable is used as a prefix for all relative path references in the application.

export const base_path: string = process.env.NEXT_PUBLIC_BASE_PATH as string;

// Number of segments in base_path (e.g., '/nextjs/demos' => 2)
export const base_segment_count: number = (base_path || '')
	.split('/')
	.filter(Boolean)
	.length;

// Index offset to drop when splitting a pathname (accounts for leading empty string)
export const base_drop_index: number = 1 + base_segment_count;

// Return pathname parts after base path, optionally skipping extra segments (e.g., theme)
export function afterBase(pathname: string, extra: number = 0): string[] {
	// Slice after base path (+ optional extra like theme) and drop empty segments
	// to avoid trailing slash issues (e.g., '/nextjs/tailwind3/pdfviewer/default/')
	// which would otherwise produce ['pdfviewer','default','']
	return (pathname || '')
		.split('/')
		.slice(base_drop_index + extra)
		.filter(Boolean);
}

// Extract theme segment from a full pathname
export function themeFromPathname(pathname: string): string {
	const parts = (pathname || '').split('/');
	return parts[base_drop_index] || '';
}