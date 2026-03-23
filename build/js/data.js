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
		"link": "stunt-double",
		"name": "Stunt Double",
		"tags": [
			{"name": "AI"},
			{"name": "User Research"},
			{"name": "Product"}
		],
		"client": "Stunt Double",
		"images": [
			{"alt": "Stunt Double", "url": "src/assets/project-images/stunt-double/hero.png"}
		],
		"synopsis": "Scale authentic user insights with AI personas that think, reason, and interact like your real users.",
		"description": "<p>Stunt Double uses AI to scale authentic user research. By creating AI personas that think, reason, and interact like real users, it enables teams to gather meaningful product insights faster and more frequently than traditional research methods.</p><br/><p>The platform helps product teams validate ideas, test experiences, and uncover user needs at scale without the overhead of recruiting and scheduling real participants for every round of research.</p><br/><p>Learn more at <a href='https://stuntdouble.io' target='_blank'>stuntdouble.io</a>.</p>"
	},
	{
		"id": "2a0cbdb3fe4d4176990235d14802ab28",
		"publish": true,
		"link": "turnout-prints",
		"name": "Turnout Prints",
		"tags": [
			{"name": "3D Printing"},
			{"name": "Prototyping"},
			{"name": "Manufacturing"}
		],
		"client": "Turnout Prints",
		"images": [
			{"alt": "Turnout Prints", "url": "src/assets/project-images/turnout-prints/hero.png"}
		],
		"synopsis": "3D printing and rapid prototyping services, turning ideas into physical reality quickly and affordably.",
		"description": "<p>Turnout Prints offers 3D printing and rapid prototyping services, helping designers, engineers, and makers bring their ideas to life. From concept to physical prototype, the service provides fast turnaround on high-quality prints.</p><br/><p>Whether it's a single prototype for validation or a small production run, Turnout Prints makes additive manufacturing accessible and straightforward.</p><br/><p>Visit <a href='https://turnoutprints.com' target='_blank'>turnoutprints.com</a> to learn more.</p>"
	}
]
