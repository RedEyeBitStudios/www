<<<<<<< HEAD
{
<<<<<<< HEAD
	const locale = navigator.language;

<<<<<<< HEAD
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
=======
	if (locale.includes("pl"))
>>>>>>> 9b72a30 (Added articles.)
	{
		return "locales/pl-PL/";
	}
	else
	{
<<<<<<< HEAD
		return "locales/en-US.xml"
>>>>>>> 6ef1b98 (Reformatted home page.)
	}
}();
{
<<<<<<< HEAD
=======
		return "locales/en-US/"
	}
}();
{
>>>>>>> 9b72a30 (Added articles.)
	const message = locale_dir.includes("pl") ? "Niewspierana przeglądarka. Strona może nie zachowywać się poprawnie." : "Unsupported browser. Page may not behave properly.";
=======
>>>>>>> 6d0d4d3 (Port page from multi-language into english only.)
	const ua = navigator.userAgent;
	if (ua.includes("OPRGX") || ua.includes("Opera"))
	{
		alert("Unsupported browser. Page may not behave properly.");
	}
<<<<<<< HEAD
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
=======
}
function loadContent(path)
{
<<<<<<< HEAD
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
}
async function loadContent(path)
{
	$("#content").load(path,
		function()
		{
			loadLocale()
		}
	);
<<<<<<< HEAD
}
async function setContentPath(path)
{
<<<<<<< HEAD
	global_path = path;
	await loadContent();
>>>>>>> 9b72a30 (Added articles.)
=======
	await loadContent(path);
>>>>>>> fc85dc0 (Added article.)
=======
>>>>>>> c7f1b58 (Did some tweaks for main page and added initial Redona API reference page.)
=======
	$("#content").load(path);
>>>>>>> 6d0d4d3 (Port page from multi-language into english only.)
}
=======
>>>>>>> be4c0c5 (Completely redesigned page architecture.)
