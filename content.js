const TARGET_CHANNEL = "Ali";
const REQUIRED_TAG = "tycoon";

function filterVideos() {
  document.querySelectorAll("ytd-video-renderer").forEach(video => {
    const title = video.querySelector("#video-title")?.innerText.toLowerCase() || "";
    const channel = video.querySelector("ytd-channel-name a")?.innerText.toLowerCase() || "";
    const isShort = video.innerHTML.includes("SHORTS");

    if (!channel.includes(TARGET_CHANNEL.toLowerCase()) ||
        !title.includes(REQUIRED_TAG.toLowerCase()) ||
        isShort) {
      video.style.display = "none";
    }
  });
}

setInterval(filterVideos, 1500);
