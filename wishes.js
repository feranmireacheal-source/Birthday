/* ============================================================
   EDIT YOUR FRIENDS HERE
   - Add a friend: copy one { ... }, block and paste it below.
   - Remove a friend: delete their whole { ... }, block.
   - Leave "" for anything you don't have.
   - Put files in the "media" folder, e.g. "media/tunde.jpg"
   - video: an .mp4 file ("media/tunde.mp4") or a YouTube link.
   - Use `backticks` around messages so apostrophes and new lines work.
   ============================================================ */
const friends = [
  { name: "Tunde",  picture: "", photo: "", video: "",
    message: `Happy birthday, my guy! You're the one person who can turn a bad day into a good story. May this year bring you big wins and soft landings.` },
  { name: "Amaka",  picture: "", photo: "", video: "",
    message: `Happy birthday! Thank you for always showing up, even when nobody asked. I hope today you get all the love you give out.` },
  { name: "Chidi",  picture: "", photo: "", video: "",
    message: `Another year older and still claiming you're the best at FIFA. I'll let you believe it for today only. Enjoy your day, champ!` },
  { name: "Zainab", picture: "", photo: "", video: "",
    message: `Wishing you peace, good health and answered prayers. You deserve every good thing coming your way.` },
  { name: "David",  picture: "", photo: "", video: "",
    message: `From late-night gist to real-life advice, you've been a brother to me. Happy birthday. Cake is compulsory.` },
  { name: "Kemi",   picture: "", photo: "", video: "",
    message: `Happy birthday to our favourite person! Keep laughing loudly and dreaming big. We're cheering for you.` },
];

/* ---------- No need to edit below this line ---------- */
(() => {
  const root = document.getElementById("birthday-wishes");
  if (!root) return;
  const papers = ["#fff3c4", "#ffdcd5", "#d5f0e6", "#e6e0ff", "#fffaf0", "#d8ecff"];
  const make = (tag, cls, text) => {
    const el = document.createElement(tag);
    if (cls) el.className = cls;
    if (text) el.textContent = text;
    return el;
  };
  const avatar = f => {
    const initial = make("span", "bw-avatar", (f.name || "?").charAt(0).toUpperCase());
    initial.setAttribute("aria-hidden", "true");
    if (!f.picture) return initial;
    const img = make("img", "bw-avatar");
    img.src = f.picture;
    img.alt = "";
    img.onerror = () => img.replaceWith(initial);
    return img;
  };
  const person = f => {
    const row = make("span", "bw-person");
    row.append(avatar(f), make("span", "bw-name", f.name));
    return row;
  };

  root.className = "bw";
  root.append(
    make("h2", "", "Birthday Wishes From Your Favourite People"),
    make("p", "bw-intro", "Tap a card to open it.")
  );
  const grid = make("div", "bw-grid");
  const dialog = make("dialog", "bw-dialog");
  root.append(grid);
  document.body.append(dialog);
  let current = 0;

  function show(i) {
    current = (i + friends.length) % friends.length;
    const f = friends[current];
    dialog.style.setProperty("--paper", papers[current % papers.length]);
    dialog.setAttribute("aria-label", "Birthday wish from " + f.name);
    dialog.replaceChildren(person(f), make("p", "", f.message));

    if (f.photo) {
      const img = make("img");
      img.src = f.photo;
      img.alt = "Photo from " + f.name;
      dialog.append(img);
    }
    if (f.video) {
      const yt = f.video.match(/(?:youtu\.be\/|v=|shorts\/)([\w-]{11})/);
      const v = make(yt ? "iframe" : "video");
      v.src = yt ? "https://www.youtube.com/embed/" + yt[1] : f.video;
      if (yt) { v.allowFullscreen = true; v.title = "Video from " + f.name; }
      else { v.controls = true; v.playsInline = true; v.preload = "metadata"; }
      dialog.append(v);
    }
    const nav = make("div", "bw-nav");
    [["Previous", () => show(current - 1)], ["Close", () => dialog.close()], ["Next", () => show(current + 1)]]
      .forEach(([label, action]) => {
        const b = make("button", "", label);
        b.type = "button";
        b.onclick = action;
        nav.append(b);
      });
    dialog.append(nav);
    if (!dialog.open) dialog.showModal();
    dialog.scrollTop = 0;
  }

  friends.forEach((f, i) => {
    const card = make("button", "bw-card");
    card.type = "button";
    card.style.setProperty("--paper", papers[i % papers.length]);
    card.style.setProperty("--tilt", [-1.5, 1, -.5, 1.5][i % 4] + "deg");
    const extra = f.video ? "Read and watch" : f.photo ? "Read and see photo" : "Read wish";
    card.append(person(f), make("span", "bw-preview", f.message), make("span", "bw-more", extra));
    card.onclick = () => show(i);
    grid.append(card);
  });

  // Removing the content on close stops any playing video
  dialog.addEventListener("close", () => dialog.replaceChildren());
  dialog.addEventListener("click", e => { if (e.target === dialog) {
    const r = dialog.getBoundingClientRect();
    if (e.clientX < r.left || e.clientX > r.right || e.clientY < r.top || e.clientY > r.bottom) dialog.close();
  }});
})();
