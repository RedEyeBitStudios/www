{
	const ua = navigator.userAgent;
	if (ua.includes("OPRGX") || ua.includes("Opera"))
	{
		alert("Unsupported browser. Page may not behave properly.");
	}
}
function loadContent(path)
{
	$("#content").load(path);
}