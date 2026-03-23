//Schema:

var projects = [
	{
		"id": "98ffad28f33e4718b883c81f1bf48523",
		"publish": true,
		"link": "departure-board",
		"name": "Departure Board",
		"tags": [
			{"name": "Embedded"},
			{"name": "C"},
			{"name": "ESP32"},
			{"name": "Hardware"}
		],
		"client": "Personal Project",
		"images": [
			{"alt": "Departure Board", "url": "src/assets/project-images/departure-board/hero.png"}
		],
		"synopsis": "A real-time transit departure display built on an ESP32-C6 microcontroller, showing live Sydney Metro and Train information on a compact LCD screen.",
		"description": "<p>This embedded project displays live Sydney Metro and Train departure information using the Transport for NSW API. Built on an ESP32-C6 microcontroller paired with a 1.47\" ST7789 LCD display, it provides real-time departure data for stations including Victoria Cross, Crows Nest, and Artarmon.</p><br/><p>The system features a web-based setup portal for WiFi and API configuration, a REST API for remote control and monitoring, automatic brightness adjustment between day and night modes, and visual status indicators via an RGB LED and on-screen delay markers.</p><br/><p>Built using the ESP-IDF framework with LVGL 8.3.0 for UI rendering, PlatformIO as the build system, cJSON for data handling, and FreeRTOS for real-time task management. The codebase is written primarily in C.</p><br/><p>The source code is available on <a href='https://github.com/mrprkr/departure-board' target='_blank'>GitHub</a>.</p>"
	},
	{
		"id": "c0ff01aa45f7468c9b763663cf65699a",
		"publish": true,
		"link": "gbr-api",
		"name": "GBR-API",
		"tags": [
			{"name": "C#"},
			{"name": "API"},
			{"name": ".NET"},
			{"name": "Docker"}
		],
		"client": "Open Source",
		"images": [
			{"alt": "GBR-API", "url": "src/assets/project-images/gbr-api/hero.png"}
		],
		"synopsis": "A cross-platform JSON proxy for the GB National Rail Live Departure Boards SOAP API, making railway data accessible to modern web applications.",
		"description": "<p>GBR-API (Huxley 2 Community Edition) transforms the complex GB National Rail Enquiries SOAP XML interface into a simple, modern JSON REST API. This enables developers to query British railway departure information using straightforward HTTP requests instead of dealing with Windows-centric SOAP protocols.</p><br/><p>The proxy supports both public and staff versions of the underlying API and includes CORS support for browser-based applications, opening up enterprise Windows APIs to developers on macOS and Linux.</p><br/><p>Built with C# 10 on ASP.NET Core (.NET 6.0) with full Docker and Docker Compose deployment support. The project includes comprehensive API documentation, station code mappings, and automated CI/CD pipelines.</p><br/><p>Licensed under EUPL-1.2. Available on <a href='https://github.com/mrprkr/GBR-API' target='_blank'>GitHub</a>.</p>"
	},
	{
		"id": "2a0cbdb3fe4d4176990235d14802ab28",
		"publish": true,
		"link": "node-whatsapp",
		"name": "Node WhatsApp",
		"tags": [
			{"name": "TypeScript"},
			{"name": "Node.js"},
			{"name": "API"},
			{"name": "Messaging"}
		],
		"client": "Open Source",
		"images": [
			{"alt": "Node WhatsApp", "url": "src/assets/project-images/node-whatsapp/hero.png"}
		],
		"synopsis": "A Node.js library for interacting with the WhatsApp Business Cloud API, enabling programmatic messaging and template management.",
		"description": "<p>A TypeScript library that simplifies interactions with the WhatsApp Business Cloud API. The library provides a clean client-based interface for retrieving message templates and sending text messages through WhatsApp's business platform.</p><br/><p>The WABAClient class handles authentication with Meta/Facebook credentials including WABA Business ID, API Key, and Phone Number ID, with sensible defaults for streamlined setup.</p><br/><p>Written entirely in TypeScript with example implementations included. Available on <a href='https://github.com/mrprkr/node-whatsapp' target='_blank'>GitHub</a>.</p>"
	},
	{
		"id": "abb1ae6a15414a32aee51e4ad95eb2b3",
		"publish": true,
		"link": "react-component-icons",
		"name": "React Component Icons",
		"tags": [
			{"name": "TypeScript"},
			{"name": "React"},
			{"name": "SVG"},
			{"name": "UI"}
		],
		"client": "Open Source",
		"images": [
			{"alt": "React Component Icons", "url": "src/assets/project-images/react-icons/hero.png"}
		],
		"synopsis": "SVG icons wrapped as React components for quick implementation and easy styling, with support for customisable size, colour, and accessibility.",
		"description": "<p>A lightweight React icon library that provides SVG icons as individual React components. Rather than using icon fonts or image assets, each icon is a self-contained component that supports tree-shaking for optimised bundle sizes.</p><br/><p>Icons are customisable via props including size, colour, container style, and alt text for accessibility. The default icon size is 24x24px with ES6 module imports so you only bundle the icons you use.</p><br/><p>Built with TypeScript and tested with Jest. Available on <a href='https://github.com/mrprkr/react-component-icons' target='_blank'>GitHub</a>.</p>"
	},
	{
		"id": "0e3224fc265f4c3397011c4d4c30f463",
		"publish": true,
		"link": "avatars",
		"name": "Diverse Avatars",
		"tags": [
			{"name": "Diversity"},
			{"name": "Data"},
			{"name": "Open Source"}
		],
		"client": "Open Source",
		"images": [
			{"alt": "Diverse Avatars", "url": "src/assets/project-images/avatars/hero.png"}
		],
		"synopsis": "A collection of diverse and representative names and avatars organised by geographic region and cultural background, for use in applications and testing.",
		"description": "<p>This project aims to create a more diverse and representative pool of names and avatars for use in software applications, testing, and design. Names and avatars are organised by geographic region and cultural background.</p><br/><p>The collection spans the Americas, Europe, Middle East, Africa, Asia, Southeast Asia, and Oceania, with regional and language-specific variants including Aboriginal Australian, Maori, Pacific Islands, and many more.</p><br/><p>Licensed under MIT. Available on <a href='https://github.com/mrprkr/avatars' target='_blank'>GitHub</a>.</p>"
	},
	{
		"id": "8068c70b0ec74df79bf2c1100de250ef",
		"publish": true,
		"link": "switch2-api",
		"name": "Switch2 API",
		"tags": [
			{"name": "JavaScript"},
			{"name": "Node.js"},
			{"name": "MongoDB"},
			{"name": "Data Viz"}
		],
		"client": "Personal Project",
		"images": [
			{"alt": "Switch2 API", "url": "src/assets/project-images/switch2/hero.png"}
		],
		"synopsis": "A web scraper and data API that extracts energy usage data from the Switch2 utility portal and stores it in MongoDB for tracking and visualisation.",
		"description": "<p>Built out of a need to better understand personal energy consumption, this project automates the collection of heating and energy usage data from a Switch2 account and persists it in a MongoDB database for analysis over time.</p><br/><p>The application uses Node.js with Express, MongoDB for data persistence, and Pug for templating. A custom scraping module handles authentication and data extraction from the Switch2 portal.</p><br/><p>Available on <a href='https://github.com/mrprkr/switch2-API' target='_blank'>GitHub</a>.</p>"
	},
	{
		"id": "fe0ef3036d8c42aba72bde58aecc2826",
		"publish": true,
		"link": "fresh-os",
		"name": "Fresh OS",
		"tags": [
			{"name": "Shell"},
			{"name": "Automation"},
			{"name": "macOS"}
		],
		"client": "Personal Project",
		"images": [
			{"alt": "Fresh OS", "url": "src/assets/project-images/fresh-os/hero.png"}
		],
		"synopsis": "A minimal shell script that automates the setup of a fresh macOS installation, installing development tools and dependencies via Homebrew.",
		"description": "<p>A straightforward automation script for getting a new Mac up and running quickly. Run the init script and it handles the rest, installing and configuring development tools and dependencies using a Brewfile.</p><br/><p>Written in Shell with a Brewfile for Homebrew package management. Available on <a href='https://github.com/mrprkr/fresh-os' target='_blank'>GitHub</a>.</p>"
	},
	{
		"id": "9c689fcc555e44f6ae55a54545cac0b9",
		"publish": true,
		"link": "best-of-london",
		"name": "Best of London",
		"tags": [
			{"name": "Gatsby"},
			{"name": "React"},
			{"name": "CSS"},
			{"name": "Web"}
		],
		"client": "Personal Project",
		"images": [
			{"alt": "Best of London", "url": "src/assets/project-images/best-of-london/hero.png"}
		],
		"synopsis": "A curated guide to the best of London, built as a static site with Gatsby and React.",
		"description": "<p>A personal project built with Gatsby and React to curate and share recommendations for the best spots in London. The static site approach ensures fast load times and easy deployment.</p><br/><p>Built with Gatsby, React, and CSS. Licensed under MIT. Available on <a href='https://github.com/mrprkr/best-of-london' target='_blank'>GitHub</a>.</p>"
	}
]
