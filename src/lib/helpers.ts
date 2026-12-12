export function getInitials(name: string) {
	return name
		.trim()
		.split(/\s+/, 2)
		.map((part) => part[0].toUpperCase())
		.join('');
}
