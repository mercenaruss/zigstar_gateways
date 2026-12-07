/* Click-to-play YouTube videos: nothing is loaded from YouTube/Google until the visitor presses play. */
document$.subscribe(function () {
  document.querySelectorAll(".video-embed:not([data-ready])").forEach(function (el) {
    el.setAttribute("data-ready", "1")
    var id = el.getAttribute("data-youtube")
    var title = el.getAttribute("data-title") || "Video"
    var button = document.createElement("button")
    button.type = "button"
    button.className = "video-embed__button"
    button.innerHTML =
      '<span class="video-embed__play" aria-hidden="true">&#9654;</span>' +
      '<span class="video-embed__text">Play video<small>Loads content from YouTube (privacy-enhanced mode)</small><span class="sr-only">: ' + title.replace(/</g, "&lt;") + '</span></span>'
    button.addEventListener("click", function () {
      var frame = document.createElement("iframe")
      frame.src = "https://www.youtube-nocookie.com/embed/" + id + "?autoplay=1"
      frame.title = title
      frame.allow = "accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
      frame.setAttribute("allowfullscreen", "")
      el.innerHTML = ""
      el.appendChild(frame)
    })
    el.innerHTML = ""
    el.appendChild(button)
  })
})
