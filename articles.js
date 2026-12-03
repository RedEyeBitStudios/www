<<<<<<< HEAD
<<<<<<< HEAD
async function fetchAndInsertArticles()
{
	const max_articles_limit = 8;
	
	let ids = [];
	let titles = [];
<<<<<<< HEAD
=======
const max_articles_limit = 8;

=======
>>>>>>> fc85dc0 (Added article.)
async function fetchAndInsertArticles()
{
	const max_articles_limit = 8;
	
	let ids = [];
	let titles = [];
<<<<<<< HEAD
	let dates = [];
>>>>>>> 9b72a30 (Added articles.)
=======
>>>>>>> fc85dc0 (Added article.)
	const locale_placeholder = await async function()
	{
		const xml_fetched = (await (await fetch(locale_dir + "locale.xml")).text()).toString();
		const xml_doc = $.parseXML(xml_fetched);
		const articles = $(xml_doc).children();
		return $(articles.find("home\\:ARTICLE_ENTER")).text().toString();
	}();
=======
>>>>>>> 6d0d4d3 (Port page from multi-language into english only.)

	// Load ids and titles.
	{
		const xml_fetched = (await (await fetch("src/home-articles.xml")).text()).toString();
		console.log(xml_fetched);
		const xml_doc = $.parseXML(xml_fetched);
		const articles = $(xml_doc).children().children();

		const articles_count = Math.min(articles.length, max_articles_limit);

		for (let i = 0; i < articles_count; i++)
		{
			const entry = $(articles[i]);
			ids.push(entry.attr("id").toString());
			titles.push(entry.text().toString());
		}
	}
<<<<<<< HEAD
<<<<<<< HEAD
=======
	// Load dates.
	{
		const xml_fetched = (await (await fetch("data/home-articles.xml")).text()).toString();
		const xml_doc = $.parseXML(xml_fetched);
		const articles = $(xml_doc).children().children();

		const articles_count = Math.min(articles.length, max_articles_limit);

		for (let i = 0; i < articles_count; i++)
		{
			const entry = $(articles[i]);
			dates.push(entry.text().toString());
		}
	}
>>>>>>> 9b72a30 (Added articles.)
=======
>>>>>>> fc85dc0 (Added article.)

	// Make entries.
	let news = $("#HOME-NEWS");

	for (let i = 0; i < ids.length; i++)
	{
		let base = document.createElement("div");
		base.className = "entry";
		$(base).on("click", () => {
<<<<<<< HEAD
<<<<<<< HEAD
			loadContent("data/articles/" + ids[i] + ".html")
=======
			setContentPath("data/articles/" + ids[i] + ".html")
>>>>>>> 9b72a30 (Added articles.)
=======
			loadContent("data/articles/" + ids[i] + ".html")
>>>>>>> 1664d74 (New article.)
		});

		let date = document.createElement("div");
		date.className = "entry-date";
<<<<<<< HEAD
<<<<<<< HEAD
		const date_str = ids[i][0] + ids[i][1] + "/" + ids[i][2] + ids[i][3] + "/" + ids[i][4] + ids[i][5] + ids[i][6] + ids[i][7];
		$(date).text(date_str);
=======
		$(date).text(dates[i]);
>>>>>>> 9b72a30 (Added articles.)
=======
		const date_str = ids[i][0] + ids[i][1] + "/" + ids[i][2] + ids[i][3] + "/" + ids[i][4] + ids[i][5] + ids[i][6] + ids[i][7];
		$(date).text(date_str);
>>>>>>> fc85dc0 (Added article.)

		let title = document.createElement("div");
		title.className = "entry-title";
		$(title).text(titles[i]);

		let check = document.createElement("div");
		check.className = "entry-check";
		$(check).text("Click to check!");

		base.append(date);
		base.append(title);
		base.append(check);

		news.append(base);
	}
}


