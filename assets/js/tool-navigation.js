(function () {
  var appsMarker = "/apps/";
  var pathname = window.location.pathname;
  var appsIndex = pathname.indexOf(appsMarker);

  if (appsIndex === -1) {
    return;
  }

  var slug = pathname
    .slice(appsIndex + appsMarker.length)
    .split("/")[0];

  if (!slug) {
    return;
  }

  var howToUseLink = document.createElement("a");
  howToUseLink.className = "fb-how-to-use";
  howToUseLink.href = pathname.slice(0, appsIndex) + "/" + slug + "/";
  
  // ADD THESE TWO LINES HERE:
  howToUseLink.target = "_blank";
  howToUseLink.rel = "noopener";
  
  howToUseLink.textContent = "How To Use";
  document.body.appendChild(howToUseLink);
})();