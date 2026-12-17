(function () {
  var reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  var reveals = document.querySelectorAll(".reveal");
  if (!reduce && "IntersectionObserver" in window) {
    var seen = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-in");
          seen.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12 });
    reveals.forEach(function (el) { seen.observe(el); });
  } else {
    reveals.forEach(function (el) { el.classList.add("is-in"); });
  }

  var footer = document.querySelector(".site-footer");
  if (footer && "IntersectionObserver" in window) {
    var bar = new IntersectionObserver(function (entries) {
      document.body.classList.toggle("footer-in", entries[0].isIntersecting);
    });
    bar.observe(footer);
  }

  var podcast = document.querySelector("[data-podcast]");
  if (podcast) {
    var poster = podcast.querySelector("img");
    if (reduce) {
      podcast.removeAttribute("data-podcast");
    } else if ("IntersectionObserver" in window) {
      var once = new IntersectionObserver(function (entries) {
        if (!entries[0].isIntersecting) return;
        once.disconnect();
        var video = document.createElement("video");
        video.muted = true;
        video.playsInline = true;
        video.setAttribute("playsinline", "");
        video.preload = "none";
        video.setAttribute("aria-label", "IronStandard Podcast mark");
        var webm = document.createElement("source");
        webm.src = "/videos/podcast-reveal.webm";
        webm.type = "video/webm";
        var mp4 = document.createElement("source");
        mp4.src = "/videos/podcast-reveal.mp4";
        mp4.type = "video/mp4";
        video.appendChild(webm);
        video.appendChild(mp4);
        video.addEventListener("ended", function () { video.pause(); });
        podcast.replaceChild(video, poster);
        var play = video.play();
        if (play && play.catch) play.catch(function () {});
      }, { threshold: 0.45 });
      once.observe(podcast);
    }
  }

  document.querySelectorAll("[data-talk]").forEach(function (block) {
    var video = block.querySelector("video");
    var playBtn = block.querySelector("[data-play]");
    var soundBtn = block.querySelector("[data-sound]");
    var caption = block.querySelector("[data-caption]");
    if (!video || !playBtn || !soundBtn) return;
    video.removeAttribute("controls");

    function syncCaption() {
      var track = video.textTracks && video.textTracks[0];
      if (!track || !caption) return;
      track.mode = "hidden";
      var cue = track.activeCues && track.activeCues[0];
      caption.textContent = cue ? cue.text : "";
    }

    video.addEventListener("loadedmetadata", function () {
      var track = video.textTracks && video.textTracks[0];
      if (!track) return;
      track.mode = "hidden";
      track.addEventListener("cuechange", syncCaption);
    });

    function setSoundLabel() {
      var on = !video.muted;
      soundBtn.textContent = on ? "Sound on" : "Sound off";
      soundBtn.setAttribute("aria-pressed", on ? "true" : "false");
    }

    function setPlayLabel() {
      playBtn.textContent = video.paused ? "Play" : "Pause";
      playBtn.setAttribute("aria-pressed", video.paused ? "false" : "true");
    }

    playBtn.addEventListener("click", function () {
      if (video.paused) {
        video.muted = video.muted;
        var attempt = video.play();
        if (attempt && attempt.catch) attempt.catch(function () {});
        block.classList.add("is-playing");
      } else {
        video.pause();
      }
      setPlayLabel();
    });

    soundBtn.addEventListener("click", function () {
      video.muted = !video.muted;
      if (video.paused) {
        var attempt = video.play();
        if (attempt && attempt.catch) attempt.catch(function () {});
        block.classList.add("is-playing");
      }
      setSoundLabel();
      setPlayLabel();
    });

    video.addEventListener("play", function () {
      block.classList.add("is-playing");
      setPlayLabel();
    });
    video.addEventListener("pause", setPlayLabel);
    video.addEventListener("ended", function () {
      video.pause();
      setPlayLabel();
    });
    setSoundLabel();
    setPlayLabel();
  });
})();
