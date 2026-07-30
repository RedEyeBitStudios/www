const locale_dir = function()
{
	const locale = navigator.language;

<<<<<<< HEAD
	if (locale.includes("pl"))
	{
		return "locales/pl-PL/";
	}
	else
	{
		return "locales/en-US/"
=======
	if (locale == "pl-PL" || locale == "pl")
	{
		return "locales/" + locale + ".xml";
	}
	else
	{
		return "locales/en-US.xml"
>>>>>>> 6ef1b98 (Reformatted home page.)
	}
}();
{
<<<<<<< HEAD
	const message = locale_dir.includes("pl") ? "Niewspierana przeglądarka. Strona może nie zachowywać się poprawnie." : "Unsupported browser. Page may not behave properly.";
	const ua = navigator.userAgent;
	if (ua.includes("OPRGX") || ua.includes("Opera"))
	{
		alert(message);
	}
}

async function loadLocale()
{
	const response = await fetch(locale_dir + "locale.xml");
	if (response.status == 200 && response.ok)
	{
		const xml_fetched = (await response.text()).toString();
		
		const xml_doc = $.parseXML(xml_fetched);

		$(xml_doc).children().children().each(function(){
			const id_name = $(this).prop("nodeName");
			$(document.getElementById(id_name)).text($(this).text());
		})
	}
	else
	{
		loadLocale();
	}
=======
	$(document).ready(
		function()
		{
			$.get(locale_url, function(locale_doc)
			{
				$(locale_doc).children().children().each(function(){
					const id_name = $(this).prop("nodeName");
				
					console.log($(this).text());
				
					$(document.getElementById(id_name)).text($(this).text());
				});
			});
		}
	)
>>>>>>> 6ef1b98 (Reformatted home page.)
}
async function loadContent(path)
{
	$("#content").load(path,
		function()
		{
			loadLocale()
		}
	);
}