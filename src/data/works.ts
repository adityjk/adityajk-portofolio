export interface WorkItem {
	number: number;
	title: string;
	link: string;
	description: string;
	role?: string;
	year: number;
	image?: string;
}

export const works: WorkItem[] = [
	{
		number: 1,
		title: "Hooklens",
		link: "https://github.com/adityjk/hooklens",
		description:
			"A webhook inspector with HMAC-verified ingest, idempotent dedupe, and retrying delivery with backoff. Next.js, TypeScript, and Postgres.",
		role: "Design & development",
		year: 2026,
		image: "/images/project_hooklens.webp",
	},
	{
		number: 2,
		title: "Meja Tiket",
		link: "https://ticket.adityajauharik.my.id",
		description:
			"A support ticket desk with a public ticket history and browser notifications when a ticket is updated. Next.js and NestJS on Postgres.",
		role: "Design & development",
		year: 2026,
		image: "/images/project_ticketdesk.webp",
	},
	{
		number: 3,
		title: "Andromeda Tours",
		link: "https://andromeda-tours.com",
		description:
			"WordPress travel site for a tour operator: Travel Monster theme, a custom blue palette, and a WhatsApp enquiry path on every trip page.",
		role: "WordPress development",
		year: 2026,
		image: "/images/project_andromeda.webp",
	},
	{
		number: 4,
		title: "Restoran Nusantara",
		link: "https://restoran-nusantara-lake.vercel.app/",
		description:
			"A clean, content-first marketing site built on WordPress with a custom block theme.",
		role: "Design & development",
		year: 2025,
		image: "/images/project_1.webp",
	},
	{
		number: 5,
		title: "Skyline Bistro",
		link: "https://prototype-seven-lake.vercel.app/",
		description:
			"A quiet, typography-led publication focused on fast, readable long-form.",
		role: "Front-end development",
		year: 2024,
		image: "/images/project_2.webp",
	},
];
